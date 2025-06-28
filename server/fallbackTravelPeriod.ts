// In-memory fallback for travel period when database is unavailable
interface TravelPeriod {
  userId: string;
  startDate: string;
  endDate: string;
  createdAt: Date;
}

class TravelPeriodCache {
  private periods = new Map<string, TravelPeriod>();

  set(userId: string, startDate: string, endDate: string): TravelPeriod {
    const period: TravelPeriod = {
      userId,
      startDate,
      endDate,
      createdAt: new Date()
    };
    this.periods.set(userId, period);
    console.log(`Stored travel period for user ${userId}: ${startDate} to ${endDate}`);
    return period;
  }

  get(userId: string): TravelPeriod | undefined {
    const period = this.periods.get(userId);
    if (period) {
      console.log(`Retrieved travel period for user ${userId}: ${period.startDate} to ${period.endDate}`);
    } else {
      console.log(`No travel period found for user ${userId}`);
    }
    return period;
  }

  clear(userId: string): void {
    this.periods.delete(userId);
  }
}

export const travelPeriodCache = new TravelPeriodCache();