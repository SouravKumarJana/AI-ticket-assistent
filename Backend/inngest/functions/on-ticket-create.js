import { inngest } from "../client.js";
import User from "../../models/user.js";
import Ticket from "../../models/ticket.js"
import { sendMail } from "../../utils/mailer.js";
import { NonRetriableError } from "inngest";
import analizeTicket from "../../utils/AiAgent.js";


export const onTicketCreated = inngest.createFunction(
    {id: "on-ticket-created", retries: 2},
    {event: "ticket/created"},
    async({event, step})=>{
        try {
            const {ticketId} = event.data;

            const ticket = await step.run("fetch-ticket", async() =>{

                const ticketObject = await Ticket.findById(ticketId);

                if(!ticketObject){
                    throw new NonRetriableError("Ticket is not found")
                }
                return ticketObject;
            })

            await step.run("update-ticket-status", async () =>{
                await Ticket.findByIdAndUpdate(ticket._id, {status: "TODO"});
            })

            const aiResponse = await  analizeTicket(ticket);

            const relatedSkills = await step.run("ai-processing", async () =>{
                let skills = [];
                if(aiResponse){
                    await Ticket.findByIdAndUpdate(ticket._id, {
                        priority: !["low", "medium", "high"].includes(aiResponse.priority) ? "medium" : aiResponse.priority ,
                        helpfullNotes: aiResponse.helpfullNotes,
                        status: "IN_PROGRESS",
                        relatedSkills: aiResponse.relatedSkills
                    })
                    skills: aiResponse.skills
                }
                return skills;
            })

            const moderator = await step.run("assign-moderator", async ()=>{

                // let user = User.findOne({   // it gives the user(moderator) which at least one skill match with related skills
                //     role: "moderator",
                //     skills: {
                //         $elemMatch: {
                //             $regex: relatedSkills("|"),
                //             $options: "i"
                //         }
                //     }
                // })

                const relatedSkillsLower = relatedSkills.map(skill => skill.toLowerCase());

                let user = await User.aggregate([      // it gives the user(moderator) which most skills are match with relatedskills
                    {
                        $match: {
                        role: "moderator"
                        }
                    },
                    {
                        $addFields: {
                        lowerSkills: {
                            $map: {
                            input: "$skills",
                            as: "skill",
                            in: { $toLower: "$$skill" }
                            }
                        }
                        }
                    },
                    {
                        $addFields: {
                        matchedSkills: {
                            $setIntersection: ["$lowerSkills", relatedSkillsLower]
                        }
                        }
                    },
                    {
                        $addFields: {
                        matchCount: { $size: "$matchedSkills" }
                        }
                    },
                    {
                        $sort: {
                        matchCount: -1 // highest match first
                        }
                    },
                    {
                        $limit: 1 // return only the best-matching user
                    }
                ]);

                if(!user){
                    user = User.findOne({
                        role: "admin"
                    })
                }

                await findByIdAndUpdate(ticket._id, {assignedTo: user?._id})

                return user;

            })

            await step.run("send-email-notification-to-moderator", async ()=>{
                if(moderator){
                    const finalTicketInfo = await Ticket.findById(ticket._id);
                    const subject = "A new ticket assigned to you";
                    const message = `About the Ticket :
                    \n\n
                    title: ${finalTicketInfo.title}
                    \n
                    description: ${finalTicketInfo.description}`

                    await sendMail(moderator.email, subject, message)
                }

                return {success: true}
            })
            
        } catch (error) {
            console.error("error is runnig at step", error.message);
            return {success: false}
        }
    }

)