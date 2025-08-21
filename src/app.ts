import express, { Express, Request, Response } from "express";
import bodyParser from "body-parser";
// import calendarRouter from "./calendar/calendar.router";
import { AppDataSourse } from "./data-sourse";
import memberRouter from "./member/member.router";
import mateRouter from "./mate/mate.router";
import conditionRouter from "./memberCondition/memberCondition.router";
import cors from "cors";
import holidayRouter from "./holiday/holiday.router";

AppDataSourse.initialize()
    .then(() => {
        console.log("✅ DB 연결 성공!");
        const app: Express = express();

        app.use(cors({
            origin: "*"
        }))

        app.use(bodyParser.json());
        app.use(express.json());

        // app.use('/calendar', jwtMiddleware, calendarRouter);
        app.use('/member', memberRouter);
        app.use('/mate', mateRouter);
        app.use('/condition', conditionRouter);
        app.use('/holiday', holidayRouter);

        const port: number = 4000;
        app.listen(port, () => {
            console.log(`서버가 포트 ${port}에서 실행 중입니다.`);
        });
    })
    .catch(error => {
        console.error("❌ DB 연결 실패!");
        console.error(error);
    });
