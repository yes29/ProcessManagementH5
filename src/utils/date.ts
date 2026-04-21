function getCurrentDate() {
  return new Date();
}

function getCurrentWeek() {
  //起止日期数组
  // const startStop = [];
  //获取当前时间
  const currentDate = getCurrentDate();
  //返回date是一周中的某一天
  const week = currentDate.getDay();
  //返回date是一个月中的某一天
  // const month = currentDate.getDate();

  //一天的毫秒数
  const millisecond = 1000 * 60 * 60 * 24;
  //减去的天数
  const minusDay = week != 0 ? week - 1 : 6;
  //alert(minusDay);
  //本周 周一
  const monday = new Date(currentDate.getTime() - minusDay * millisecond);
  //本周 周日
  const sunday = new Date(monday.getTime() + 6 * millisecond);
  return {
    monday: timestampToTime(new Date(monday).getTime()),
    sunday: timestampToTime(new Date(sunday).getTime())
  };
}

export function getCurrentMonth(month?: number) {
  //获取当前时间
  const currentDate = getCurrentDate();
  //获得当前月份0-11
  let currentMonth = currentDate.getMonth() + (month || 0);
  //获得当前年份4位年
  let currentYear = currentDate.getFullYear();
  if (currentMonth < 0) {
    // 可以处理半年内负数
    currentMonth = 12 + (month || 0);
    currentYear = currentYear - 1;
  }
  //求出本月第一天
  const firstDay = new Date(currentYear, currentMonth, 1);

  //当为12月的时候年份需要加1
  //月份需要更新为0 也就是下一年的第一个月
  if (currentMonth == 11) {
    currentYear++;
    currentMonth = 0; //就为
  } else {
    //否则只是月份增加,以便求的下一月的第一天
    currentMonth++;
  }

  //一天的毫秒数
  const millisecond = 1000 * 60 * 60 * 24;
  //下月的第一天
  const nextMonthDayOne = new Date(currentYear, currentMonth, 1);
  //求出上月的最后一天
  const lastDay = new Date(nextMonthDayOne.getTime() - millisecond);

  //返回
  return {
    firstDay: timestampToTime(new Date(firstDay).getTime()),
    lastDay: timestampToTime(new Date(lastDay).getTime())
  };
}

/**
 *获取两个时间的时间差
 */
function getDay(day: number, currentDate?: string) {
  const today = currentDate ? new Date(currentDate) : new Date();
  const targetday_milliseconds = today.getTime() + 1000 * 60 * 60 * 24 * day;
  today.setTime(targetday_milliseconds); //注意，这行是关键代码
  const tYear = today.getFullYear();
  let tMonth = today.getMonth();
  let tDate = today.getDate();
  tMonth = doHandleMonth(tMonth + 1);
  tDate = doHandleMonth(tDate);
  return tYear + '-' + tMonth + '-' + tDate;
}
// 月份少于0，添加0
function doHandleMonth(month: number) {
  let m = month;
  if (month.toString().length == 1) {
    m = Number('0' + month);
  }
  return m;
}
// 时间戳转成日期
export const timestampToTime = (
  timestamp: number,
  type?: string,
  slash?: string
) => {
  const date = new Date(timestamp); // 时间戳为10位需*1000，时间戳为13位的话不需乘1000
  const Y = date.getFullYear() + (slash || '-');
  const M =
    (date.getMonth() + 1 < 10
      ? '0' + (date.getMonth() + 1)
      : date.getMonth() + 1) + (slash || '-');
  let D = date.getDate() as any;
  if (D < 10) {
    D = '0' + D;
  }
  let h = date.getHours() as any;
  if (h < 10) {
    h = '0' + h;
  }
  h = h + ':';
  let m = date.getMinutes() as any;
  if (m < 10) {
    m = '0' + m;
  }
  m = m + ':';
  let s = date.getSeconds() as any;
  if (s < 10) {
    s = '0' + s;
  }
  const de = D + ' ';
  if (type == 'h') {
    return Y + M + de + h;
  }
  if (type == 'm') {
    return Y + M + de + h + m;
  }
  if (type == 's') {
    return Y + M + de + h + m + s;
  }
  if (type == 'md') {
    return M + D;
  }
  return Y + M + D;
};
export const deteSelectList = [
  { name: '全部', value: '' },
  { name: '今天', value: getDay(0) + ',' + getDay(0) },
  { name: '近3天', value: getDay(-3) + ',' + getDay(0) },
  { name: '近7天', value: getDay(-7) + ',' + getDay(0) },
  {
    name: '本周',
    value: getCurrentWeek().monday + ',' + getCurrentWeek().sunday
  },
  {
    name: '上周',
    value:
      getDay(-7, getCurrentWeek().monday) +
      ',' +
      getDay(-1, getCurrentWeek().monday)
  },
  {
    name: '本月',
    value: getCurrentMonth().firstDay + ',' + getCurrentMonth().lastDay
  },
  { name: '近30天', value: getDay(-30) + ',' + getDay(0) },
  {
    name: '上月',
    value: getCurrentMonth(-1).firstDay + ',' + getCurrentMonth(-1).lastDay
  }
];
// console.log(deteSelectList);

// 月份 日 补0
export function replenishZero(date: string, char: string) {
  if (!char) char = '-';
  const arr = date.split(char);
  // 如果年份在后面 先调换位置
  if (arr[2].length == 4) {
    const temp = arr[0];
    const temp1 = arr[1];
    arr[0] = arr[2];
    arr[1] = temp;
    arr[2] = temp1;
  }
  if (arr[1].length == 1) arr[1] = '0' + arr[1];
  if (arr[2].length == 1) arr[2] = '0' + arr[2];
  return arr.join('-');
}
// 获取当前日期
export function getNowFormatDate() {
  const date = new Date();
  const seperator1 = '-';
  const year = date.getFullYear();
  let month = (date.getMonth() + 1) as any;
  let strDate = date.getDate() as any;
  if (month >= 1 && month <= 9) {
    month = '0' + month;
  }
  if (strDate >= 0 && strDate <= 9) {
    strDate = '0' + strDate;
  }
  const currentdate = year + seperator1 + month + seperator1 + strDate;
  return currentdate;
}
// 获取往后第7天
export function getNextSevenDay(n: number) {
  let today = new Date();
  const nextDay = new Date(today).setDate(today.getDate() + n);
  return new Date(nextDay);
}
// 获取到当前月份 格式为2024-03
export function getCurrentYearMonth() {
  // 创建一个Date对象表示当前日期和时间
  const now = new Date();
  // 获取年份（四位数）
  const year = now.getFullYear();
  // 获取月份（从0开始，所以需要+1）
  const month = String(now.getMonth() + 1).padStart(2, '0');
  // 拼接年份和月份，并返回结果
  return `${year}-${month}`;
}
// 获取上个月1号
export function getLastFormatDate() {
  const date = new Date();
  const seperator1 = '-';
  let year = date.getFullYear();
  let month = (date.getMonth() + 1) as any;
  if (month == 1) {
    month = 12;
    year -= 1;
  } else {
    month -= 1;
  }
  if (month >= 1 && month <= 9) {
    month = '0' + month;
  }
  const currentdate = year + seperator1 + month + seperator1 + '01';
  return currentdate;
}
// 日期 2022/1/2 转为 2022-01-02
export function dateConvert(date: string) {
  const dateArr = date.split('/') as any;
  if (dateArr[1] < 10) dateArr[1] = '0' + dateArr[1];
  if (dateArr[2] < 10) dateArr[2] = '0' + dateArr[2];
  return dateArr.join('-');
}

//获取格式：2022-03-02前一天日期
export function getLastDay(date: string) {
  if (!date) return;
  const lastDayTime = new Date(date).getTime() - 86400000;
  const lastDay = new Date(lastDayTime).toLocaleDateString();
  return dateConvert(lastDay);
}
//获取格式：2022-03-02后一天日期
export function getNextDay(date: string) {
  if (!date) return;
  const lastDayTime = new Date(date).getTime() + 86400000;
  const lastDay = new Date(lastDayTime).toLocaleDateString();
  return dateConvert(lastDay);
}

// 获取上个月 ， 传入2024-01 返回 2023-12
export function getLastMonth(yearMonth: string) {
  const [year, month] = yearMonth.split('-').map(Number);
  const prevMonth = month - 1 || 12;
  const prevYear = prevMonth == 12 ? year - 1 : year;
  return `${prevYear.toString().padStart(4, '0')}-${prevMonth
    .toString()
    .padStart(2, '0')}`;
}
// 获取下个月 ， 传入2024-01 返回 2024-02
export function getNextMonth(yearMonth: string) {
  const [year, month] = yearMonth.split('-').map(Number);
  const nextMonth = (month % 12) + 1;
  const nextYear = nextMonth === 1 ? year + 1 : year;
  return `${nextYear.toString().padStart(4, '0')}-${nextMonth
    .toString()
    .padStart(2, '0')}`;
}
// 传入-1获取上周日期范围、0这周、1下周、2下下周 类推
export function getWeekTime(n: number) {
  const list = [];
  const now = new Date();
  const dayOfWeek = now.getDay();
  const start = new Date(now);
  const end = new Date(now);
  if (n === 0) {
    start.setDate(now.getDate() - dayOfWeek + 1);
    end.setDate(now.getDate() + (7 - dayOfWeek));
  } else if (n > 0) {
    start.setDate(now.getDate() + (7 - dayOfWeek + 1) + (n - 1) * 7);
    end.setDate(start.getDate() + 6);
  } else {
    start.setDate(now.getDate() - (dayOfWeek - 1) - 7 * -n);
    end.setDate(now.getDate() - (dayOfWeek - 7) - 7 * -n);
  }
  for (let d = new Date(start); d <= end; d.setDate(d.getDate() + 1)) {
    list.push(dateConvert(d.toLocaleDateString()));
  }
  return list;
}
// 传入-1获取上月日期范围、0这月、1下月、2下下个月 类推
export function getMonthTime(n: number) {
  const list = [];
  const now = new Date();
  const start = new Date(now.getFullYear(), now.getMonth() + n, 1);
  const end = new Date(now.getFullYear(), now.getMonth() + n + 1, 0);
  for (let d = new Date(start); d <= end; d.setDate(d.getDate() + 1)) {
    list.push(dateConvert(d.toLocaleDateString()));
  }
  return list;
}
// 传入-1获取上一年、0这一年、1下一年
export function getYearTime(n: number) {
  const now = new Date();
  const year = now.getFullYear();
  return year + n;
}
export function getCurYear() {
  const now = new Date();
  const year = now.getFullYear();
  return year;
}
export function getCurMonth(n?: string) {
  // 创建一个Date对象表示当前日期和时间
  const currentDate = new Date();

  // 使用getMonth()方法获取当前月份（0-11）
  const currentMonth = currentDate.getMonth();

  // 将月份值加1，使其符合常规的月份表示（1-12）
  const monthValue = currentMonth + 1;

  return monthValue + (n || '');
}
// 获取过去n天的日期 0表示今天 1表示昨天 7表示7天前
export function getLastDate(n: number) {
  const lastDayTime = new Date().getTime() - 86400000 * n;
  const lastDay = new Date(lastDayTime).toLocaleDateString();
  return dateConvert(lastDay);
}

//获取前n个月日期,传入2024-03-02,2,返回2024-01-02
export function getPreviousMonthsDate(inputDateStr: string, n: number) {
  // 创建一个Date对象
  console.log('inputDateStr', inputDateStr);
  const inputDate = new Date(inputDateStr);
  // 检查日期是否有效
  if (isNaN(inputDate.getTime())) {
    throw new Error('Invalid date format');
  }
  // 设置月份为前n个月（注意月份是从0开始的）
  inputDate.setMonth(inputDate.getMonth() - n);

  // 如果月份小于0，说明跨年了，需要修改年份并调整月份
  if (inputDate.getMonth() < 0) {
    const yearsToSubtract = Math.ceil(-inputDate.getMonth() / 12); // 需要减去的年份数
    inputDate.setFullYear(inputDate.getFullYear() - yearsToSubtract);
    inputDate.setMonth(inputDate.getMonth() + yearsToSubtract * 12); // 调整月份
  }
  // 使用Date对象的getFullYear, getMonth, getDate方法来获取年、月、日，并格式化为字符串
  const year = inputDate.getFullYear();
  const month = String(inputDate.getMonth() + 1).padStart(2, '0'); // 月份从0开始，所以需要+1
  const day = String(inputDate.getDate()).padStart(2, '0'); // 使用padStart确保两位数
  // 返回格式化后的日期字符串
  return `${year}-${month}-${day}`;
}

//传入2023,3 返回2023年3月份的最后一天
export function getLastDayOfMonthForYear(year: number, month: number): string {
  // 构建日期对象，设置为下个月的第一天，然后减去一天即为当前月的最后一天
  const date = new Date(year, month - 1, 1);
  date.setMonth(date.getMonth() + 1);
  date.setDate(date.getDate() - 1);

  const lastDay = date.getDate();
  const formattedDate = `${year}-${month.toString().padStart(2, '0')}-${lastDay
    .toString()
    .padStart(2, '0')}`;

  return formattedDate;
}

// 获取当前日期：2026年3月28日 星期六
export function formatDateToChinese(date = new Date()) {
  const d = new Date(date);
  const year = d.getFullYear();
  const month = d.getMonth() + 1;
  const day = d.getDate();

  const weekList = ['日', '一', '二', '三', '四', '五', '六'];
  const week = weekList[d.getDay()];

  return `${year}年${month}月${day}日 星期${week}`;
}
export function getTodayDate(type?: string) {
  const myDate = new Date();
  const myYear = myDate.getFullYear();
  let myMonth = (myDate.getMonth() + 1).toString();
  let myToday = myDate.getDate().toString(); //获取当前日(1-31)

  if (type === 'ch') {
    return myYear + '年' + myMonth + '月' + myToday + '日';
  }
  if (Number(myMonth) < 10) {
    myMonth = '0' + myMonth;
  }
  if (Number(myToday) < 10) {
    myToday = '0' + myToday;
  }

  return myYear + '-' + myMonth + '-' + myToday;
}

/**
 * 日期字符串格式转换：将 YYYY-MM-DD 或 YYYY-MM-DD HH:mm:ss 转为 YYYY.MM.DD
 * @param dateStr - 原始日期字符串（支持 "2026-04-14" 或 "2026-04-14 15:06:36"）
 * @returns 转换后的日期字符串（格式：YYYY.MM.DD），异常时返回空字符串
 */
export const formatDateToDot = (dateStr: string | undefined | null): string => {
  // 1. 空值校验：null/undefined/空字符串直接返回空
  if (!dateStr || typeof dateStr !== 'string') {
    return '';
  }

  try {
    // 2. 分割日期和时间部分，只保留日期部分（YYYY-MM-DD）
    const datePart = dateStr.trim().split(' ')[0];

    // 3. 校验日期部分格式是否为 YYYY-MM-DD（简单正则校验）
    const dateReg = /^\d{4}-\d{2}-\d{2}$/;
    if (!dateReg.test(datePart)) {
      console.warn(
        `日期格式错误，仅支持 YYYY-MM-DD 或 YYYY-MM-DD HH:mm:ss，当前输入：${dateStr}`
      );
      return '';
    }

    // 4. 将 - 替换为 .，得到 YYYY.MM.DD
    return datePart.replace(/-/g, '.');
  } catch (error) {
    // 5. 异常捕获：防止未知错误导致程序崩溃
    console.error('日期转换失败：', error);
    return '';
  }
};
