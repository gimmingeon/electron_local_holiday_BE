import { Router } from "express";
import { AppDataSourse } from "../data-sourse";
import { Member } from "../entity/member.entity";
import { Holiday } from "../entity/holiday.entity";
import { HolidayService } from "./holiday.service";
import HolidayController from "./holiday.controller";

const holidayRouter = Router();

const memberRepository = AppDataSourse.getRepository(Member);
const holidayRepository = AppDataSourse.getRepository(Holiday);
const dataSource = AppDataSourse;
const holidayService = new HolidayService(holidayRepository, memberRepository, dataSource);
const holidayController = new HolidayController(holidayService);

holidayRouter.post("/", (req, res) => holidayController.registerHoliday(req, res));
holidayRouter.get("/days", (req, res) => holidayController.findHoliday(req, res));
holidayRouter.delete("/", (req, res) => holidayController.deleteHoliday(req, res));
holidayRouter.get("/month", (req, res) => holidayController.getMonth(req, res));

export default holidayRouter;