import React, { useEffect, useState } from 'react';
import { View, Text } from 'react-native';

const days = ['SUN', 'MON', 'TUE', 'WED', 'THU', 'FRI', 'SAT'];

const DigitalClock = () => {
  const [date, setDate] = useState(new Date());
  // Placeholder temperature value
  const temperature = 24.6;

  useEffect(() => {
    const timer = setInterval(() => {
      setDate(new Date());
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  const hours = date.getHours();
  const minutes = date.getMinutes();
  let ampm = true;
  ampm =  hours >= 12;
  const displayHour = hours % 12 === 0 ? 12 : hours % 12;
  const month = date.getMonth() + 1;
  const day = date.getDate();
  const year = date.getFullYear();
  const weekday = days[date.getDay()];
  const isCelsius = true

  return (
    <View className="bg-gray-200 rounded-lg p-5 items-center w-60 shadow-lg">
      <View className="flex-row items-end mb-2">
        <Text className="text-lg mr-2 text-gray-800 font-bold">{ampm ? 'PM' : 'AM'}</Text>
        <Text className="text-5xl font-bold text-gray-900">{`${displayHour.toString().padStart(2, '0')}:${minutes.toString().padStart(2, '0')}`}</Text>
      </View>
      <View className="flex-row justify-between w-full">
        <Text className="text-lg text-gray-700 font-medium">{`${month}/${day} ${weekday}`}</Text>
        <Text className="text-lg text-gray-700 font-medium">{isCelsius ? `${temperature}°C` : `${(temperature * 9/5 + 32).toFixed(1)}°F`}</Text>
      </View>
    </View>
  );
};

export default DigitalClock;