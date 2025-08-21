import { Request, Response } from "express";
import { HolidayService } from "./holiday.service";

export default class HolidayController {
    constructor(
        private readonly holidayService: HolidayService
    ) { }

    registerHoliday = async (req: Request, res: Response): Promise<void> => {
        try {
            const holidaysData = req.body as Array<{ [key: string]: any }>;

            const parsedData = holidaysData.map(dayObj => {
                const dateKey = Object.keys(dayObj).find(key => key.startsWith("day"));
                if (!dateKey) {
                    throw new Error("유효하지 않은 day key");
                }
                const date = dayObj[dateKey] as string;
                const holidayType = dayObj.holidayType as "legal" | "nonLegal";

                const members = Array.isArray(dayObj.members) ? dayObj.members : [];
                const memberData = members.map((m: any) => ({
                    name: m.name as string,
                    type: m.type as "annual" | "nonAunnual"
                }));
                return { date, holidayType, members: memberData };
            });

            await this.holidayService.registerHolidaysInTransaction(parsedData);

            res.status(201).json({ message: "휴일 등록 성공" });

        } catch (error) {
            console.error(error);
            res.status(500).json({ message: "서버 에러가 발생했습니다." });
        }
    }

    findHoliday = async (req: Request, res: Response): Promise<void> => {
        const { year, month } = req.query as { year: string; month: string };
        if (!year || !month) {
            res.status(400).json({ message: "year, month 쿼리가 필요합니다." });
            return;
        }

        try {
            const holidays = await this.holidayService.getHoliday(year, month);
            res.status(200).json(holidays);
        } catch (error) {
            res.status(500).json({ message: "서버 오류" });
        }
    };


    getMonth = async (req: Request, res: Response): Promise<void> => {
        try {
            const holiday = await this.holidayService.getMonth();

            res.status(200).json(holiday);
        } catch (error) {
            res.status(500).json({ error });
        }
    }

    deleteHoliday = async (req: Request, res: Response): Promise<void> => {
        try {
            const { yearMonth }: { yearMonth: string } = req.body;

            await this.holidayService.deleteHoliday(yearMonth);

            res.status(201).json({ message: "휴일 삭제 성공" });
        } catch (error) {
            console.error(error);
            res.status(500).json({ message: "서버 에러 발생" });
        }
    }
}