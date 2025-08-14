import dayjs from "dayjs";
import utc from "dayjs/plugin/utc";
import timezone from "dayjs/plugin/timezone";

function getTimeZone(date) {
    dayjs.extend(utc);
    dayjs.extend(timezone);
    return dayjs(date).tz("Asia/Dhaka").format();
}

export { getTimeZone }