// This is just an example of a function that could be used in multiple files

// Helper function to safely create a Date object (Takes a date string and returns a Date object)
const safeCreateDate = (dateString: string): Date => {
  const date = new Date(dateString);
  if (isNaN(date.getTime())) {
    console.warn('Invalid date string:', dateString);
    // Return a far future date for invalid strings to avoid breaking comparisons
    return new Date('2099-12-31T23:59:59Z');
  }
  return date;
};

// Determine event status based on start and end dates (Takes no parameters and returns a status string)
export const getEventStatus = (
  startDate: string,
  endDate: string
): 'active' | 'upcoming' | 'ended' => {
  const now = new Date();
  const start = safeCreateDate(startDate);
  const end = safeCreateDate(endDate);

  if (now < start) return 'upcoming';
  if (now >= start && now <= end) return 'active';
  return 'ended';
};