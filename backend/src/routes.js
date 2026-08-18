import express from "express";
import { createToken,getAllTickets,updateTicketStatus } from "./controller/ticketController.js";
const router = express.Router();

router.post("/create-ticket", createToken);
router.get("/all-tickets",getAllTickets);
router.patch("/:id", updateTicketStatus);

export default router;
