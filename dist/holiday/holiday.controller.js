"use strict";
var __awaiter = (this && this.__awaiter) || function (thisArg, _arguments, P, generator) {
    function adopt(value) { return value instanceof P ? value : new P(function (resolve) { resolve(value); }); }
    return new (P || (P = Promise))(function (resolve, reject) {
        function fulfilled(value) { try { step(generator.next(value)); } catch (e) { reject(e); } }
        function rejected(value) { try { step(generator["throw"](value)); } catch (e) { reject(e); } }
        function step(result) { result.done ? resolve(result.value) : adopt(result.value).then(fulfilled, rejected); }
        step((generator = generator.apply(thisArg, _arguments || [])).next());
    });
};
Object.defineProperty(exports, "__esModule", { value: true });
class HolidayController {
    constructor(holidayService) {
        this.holidayService = holidayService;
        this.registerHoliday = (req, res) => __awaiter(this, void 0, void 0, function* () {
            try {
                const holidaysData = req.body;
                const parsedData = holidaysData.map(dayObj => {
                    const dateKey = Object.keys(dayObj).find(key => key.startsWith("day"));
                    if (!dateKey) {
                        throw new Error("유효하지 않은 day key");
                    }
                    const date = dayObj[dateKey];
                    const holidayType = dayObj.holidayType;
                    const members = Array.isArray(dayObj.members) ? dayObj.members : [];
                    const memberData = members.map((m) => ({
                        name: m.name,
                        type: m.type
                    }));
                    return { date, holidayType, members: memberData };
                });
                yield this.holidayService.registerHolidaysInTransaction(parsedData);
                res.status(201).json({ message: "휴일 등록 성공" });
            }
            catch (error) {
                console.error(error);
                res.status(500).json({ message: "서버 에러가 발생했습니다." });
            }
        });
        this.findHoliday = (req, res) => __awaiter(this, void 0, void 0, function* () {
            const { year, month } = req.query;
            if (!year || !month) {
                res.status(400).json({ message: "year, month 쿼리가 필요합니다." });
                return;
            }
            try {
                const holidays = yield this.holidayService.getHoliday(year, month);
                res.status(200).json(holidays);
            }
            catch (error) {
                res.status(500).json({ message: "서버 오류" });
            }
        });
        this.getMonth = (req, res) => __awaiter(this, void 0, void 0, function* () {
            try {
                const holiday = yield this.holidayService.getMonth();
                res.status(200).json(holiday);
            }
            catch (error) {
                res.status(500).json({ error });
            }
        });
        this.deleteHoliday = (req, res) => __awaiter(this, void 0, void 0, function* () {
            try {
                const { yearMonth } = req.body;
                yield this.holidayService.deleteHoliday(yearMonth);
                res.status(201).json({ message: "휴일 삭제 성공" });
            }
            catch (error) {
                console.error(error);
                res.status(500).json({ message: "서버 에러 발생" });
            }
        });
    }
}
exports.default = HolidayController;
