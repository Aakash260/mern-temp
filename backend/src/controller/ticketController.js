import Ticket from "../model/Ticket.js"; 
import generateSummary from "../config/openai.js";

export const createToken = async (req, res) => {
  try {
   

   const { customerName, email, subject, description } =
  req.body;
 
 const generateAiData = await generateSummary(description);
 
   const existingTicket = await Ticket.findOne({ email });

    if (existingTicket) {
      return res.status(409).json({
        success: false,
        message: "A ticket already exists with this email.",
      });
    }
    
const ticket = await Ticket.create({
  customerName,
  email,
  subject,
  description,
  priority:generateAiData.priority,
  summary:generateAiData.summary,
});

    res.status(201).json({
      success: true,
      message: "Ticket saved successfully",
      data: ticket,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};
 
export const getAllTickets = async (req, res) => {
  try {
    const tickets = await Ticket.find().sort({ createdAt: -1 });

    res.status(200).json({
      success: true,
      count: tickets.length,
      data: tickets,
    });
  } catch (error) {
    console.error(error);

    res.status(500).json({
      success: false,
      message: "Failed to fetch tickets",
    });
  }
};

 
export const updateTicketStatus = async (req, res) => {
  try {
    const { id } = req.params;
    const { status } = req.body;

  
    const allowedStatus = ["open", "in-progress", "closed"];

    if (!allowedStatus.includes(status)) {
      return res.status(400).json({
        success: false,
        message: "Invalid status",
      });
    }

    const ticket = await Ticket.findByIdAndUpdate(
      id,
      { status },
      {
        new: true,
        runValidators: true,
      }
    );

    if (!ticket) {
      return res.status(404).json({
        success: false,
        message: "Ticket not found",
      });
    }

    res.status(200).json({
      success: true,
      message: "Ticket status updated successfully",
      data: ticket,
    });
  } catch (error) {
    console.error(error);

    res.status(500).json({
      success: false,
      message: "Failed to update ticket status",
    });
  }
};