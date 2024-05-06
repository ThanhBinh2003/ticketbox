import express from "express";
import {
    deleteEvetn,
    detailEvent,
    editEvent,
    getManageEvent,
    getManageEventById,
    listEvent,
    listUserEvent,
    listUserRegister,
    postEvent,
    renderEventPage,
    sendMailEvent,
} from "../controller/eventController.js";

const router = express.Router();

// [get --role: admin] events/
router.get("/getEvent", getManageEvent);
router.get("/getEventById/:eid", getManageEventById);

//render event page
router.get("/", renderEventPage);
//[post] events/add
router.post("/add", postEvent);

//[delete] events/delete/eId
router.delete("/delete/:eId", deleteEvetn);

//[put] events/edit/eId
router.put("/edit/:eId", editEvent);

//[get --role: user] events/
router.get("/userEvent", listEvent);

//[post] events/sendEventEmail
router.post("/sendEventMail", sendMailEvent);

//[get] events/listRegister
router.get("/listUser/:eid", listUserRegister);

//[get] events/userEvents
router.get("/listEvents", listUserEvent);

//[get] events/detailEvent
router.get("/detail/:eid", detailEvent);

export default router;
