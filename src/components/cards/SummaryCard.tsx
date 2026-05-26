import { Text, View } from 'react-native';

interface SummaryCardProps {
  title: string;
  amount: string;
  bgColor: string;
}

const SummaryCard = ({
  title,
  amount,
  bgColor,
}: SummaryCardProps) => {
  return (
    <View
      style={{
        backgroundColor: bgColor,
      }}
      className="flex-1 p-4 rounded-3xl mx-1"
    >
      <Text className="text-white text-base">
        {title}
      </Text>

      <Text className="text-white text-2xl font-bold mt-2">
        ₹{amount}
      </Text>
    </View>
  );
};

export default SummaryCard;