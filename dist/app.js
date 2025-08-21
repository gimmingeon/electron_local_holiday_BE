"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = __importDefault(require("express"));
const body_parser_1 = __importDefault(require("body-parser"));
// import calendarRouter from "./calendar/calendar.router";
const data_sourse_1 = require("./data-sourse");
const member_router_1 = __importDefault(require("./member/member.router"));
const mate_router_1 = __importDefault(require("./mate/mate.router"));
const memberCondition_router_1 = __importDefault(require("./memberCondition/memberCondition.router"));
const cors_1 = __importDefault(require("cors"));
const holiday_router_1 = __importDefault(require("./holiday/holiday.router"));
data_sourse_1.AppDataSourse.initialize()
    .then(() => {
    console.log("✅ DB 연결 성공!");
    const app = (0, express_1.default)();
    app.use((0, cors_1.default)({
        origin: "*"
    }));
    app.use(body_parser_1.default.json());
    app.use(express_1.default.json());
    // app.use('/calendar', jwtMiddleware, calendarRouter);
    app.use('/member', member_router_1.default);
    app.use('/mate', mate_router_1.default);
    app.use('/condition', memberCondition_router_1.default);
    app.use('/holiday', holiday_router_1.default);
    const port = 4000;
    app.listen(port, () => {
        console.log(`서버가 포트 ${port}에서 실행 중입니다.`);
    });
})
    .catch(error => {
    console.error("❌ DB 연결 실패!");
    console.error(error);
});
