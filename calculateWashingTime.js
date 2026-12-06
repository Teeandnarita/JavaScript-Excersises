function calculateWashingTime(times, days) {
    let totalTimes = times*21
    let totalSec = totalTimes*days
    let totalFull = totalSec/60
    let totalReminder = totalSec%60
    return Math.floor(totalFull) + " minutes and " + totalReminder + " seconds"
}
