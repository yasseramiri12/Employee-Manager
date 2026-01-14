// Moroccan Holidays Configuration
// Includes both fixed national holidays and Islamic holidays (approximate dates for 2025-2027)

// Fixed National Holidays (same date every year)
const FIXED_HOLIDAYS = [
    // New Year's Day
    { month: 1, day: 1, name: 'New Year\'s Day' },
    // Proclamation of Independence Day
    { month: 1, day: 11, name: 'Proclamation of Independence Day' },
    // Labour Day
    { month: 5, day: 1, name: 'Labour Day' },
    // Throne Day
    { month: 7, day: 30, name: 'Throne Day' },
    // Oued Ed-Dahab Day
    { month: 8, day: 14, name: 'Oued Ed-Dahab Day' },
    // Revolution of the King and People
    { month: 8, day: 20, name: 'Revolution of the King and People' },
    // Youth Day
    { month: 8, day: 21, name: 'Youth Day' },
    // Green March Day
    { month: 11, day: 6, name: 'Green March Day' },
    // Independence Day
    { month: 11, day: 18, name: 'Independence Day' },
];

// Islamic Holidays (dates vary yearly based on lunar calendar)
// These are approximate dates and should be updated based on moon sighting
const ISLAMIC_HOLIDAYS = {
    2025: [
        // Eid al-Fitr (end of Ramadan) - 2 days
        '2025-03-30', '2025-03-31',
        // Eid al-Adha (Feast of Sacrifice) - 2 days
        '2025-06-06', '2025-06-07',
        // Islamic New Year (1 Muharram)
        '2025-06-26',
        // Mawlid (Prophet's Birthday)
        '2025-09-04',
    ],
    2026: [
        // Eid al-Fitr - 2 days
        '2026-03-20', '2026-03-21',
        // Eid al-Adha - 2 days
        '2026-05-27', '2026-05-28',
        // Islamic New Year
        '2026-06-16',
        // Mawlid
        '2026-08-25',
    ],
    2027: [
        // Eid al-Fitr - 2 days
        '2027-03-09', '2027-03-10',
        // Eid al-Adha - 2 days
        '2027-05-16', '2027-05-17',
        // Islamic New Year
        '2027-06-06',
        // Mawlid
        '2027-08-14',
    ],
};

/**
 * Get all holidays for a specific year
 * @param {number} year - The year to get holidays for
 * @returns {string[]} - Array of date strings in YYYY-MM-DD format
 */
export const getHolidaysForYear = (year) => {
    const holidays = [];

    // Add fixed holidays
    FIXED_HOLIDAYS.forEach(holiday => {
        const month = String(holiday.month).padStart(2, '0');
        const day = String(holiday.day).padStart(2, '0');
        holidays.push(`${year}-${month}-${day}`);
    });

    // Add Islamic holidays for the year if available
    if (ISLAMIC_HOLIDAYS[year]) {
        holidays.push(...ISLAMIC_HOLIDAYS[year]);
    }

    return holidays;
};

/**
 * Check if a date is a holiday
 * @param {Date} date - The date to check
 * @returns {boolean} - True if the date is a holiday
 */
export const isHoliday = (date) => {
    const year = date.getFullYear();
    const holidays = getHolidaysForYear(year);
    const dateStr = date.toISOString().split('T')[0];
    return holidays.includes(dateStr);
};

/**
 * Check if a date is a weekend (Saturday or Sunday)
 * @param {Date} date - The date to check
 * @returns {boolean} - True if the date is a weekend
 */
export const isWeekend = (date) => {
    const dayOfWeek = date.getDay();
    return dayOfWeek === 0 || dayOfWeek === 6; // Sunday = 0, Saturday = 6
};

/**
 * Calculate business days between two dates (excluding weekends and holidays)
 * @param {string|Date} startDate - Start date
 * @param {string|Date} endDate - End date
 * @returns {number} - Number of business days
 */
export const calculateBusinessDays = (startDate, endDate) => {
    if (!startDate || !endDate) return 0;

    const start = new Date(startDate);
    const end = new Date(endDate);

    if (isNaN(start.getTime()) || isNaN(end.getTime())) return 0;
    if (end < start) return 0;

    let count = 0;
    const current = new Date(start);

    while (current <= end) {
        if (!isWeekend(current) && !isHoliday(current)) {
            count++;
        }
        current.setDate(current.getDate() + 1);
    }

    return count;
};

/**
 * Get holiday name for a date (if it's a holiday)
 * @param {Date} date - The date to check
 * @returns {string|null} - Holiday name or null
 */
export const getHolidayName = (date) => {
    const month = date.getMonth() + 1;
    const day = date.getDate();

    const fixedHoliday = FIXED_HOLIDAYS.find(h => h.month === month && h.day === day);
    if (fixedHoliday) return fixedHoliday.name;

    const dateStr = date.toISOString().split('T')[0];
    const year = date.getFullYear();

    if (ISLAMIC_HOLIDAYS[year]?.includes(dateStr)) {
        // Determine which Islamic holiday based on approximate month
        const monthNum = date.getMonth();
        if (monthNum <= 3) return 'Eid al-Fitr';
        if (monthNum <= 5) return 'Eid al-Adha';
        if (monthNum <= 6) return 'Islamic New Year';
        return 'Mawlid (Prophet\'s Birthday)';
    }

    return null;
};

export default {
    getHolidaysForYear,
    isHoliday,
    isWeekend,
    calculateBusinessDays,
    getHolidayName,
    FIXED_HOLIDAYS,
    ISLAMIC_HOLIDAYS,
};
