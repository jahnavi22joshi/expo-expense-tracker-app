import { COLORS } from '@/constants/colors';
import { useExpenseStore } from '@/store/expenseStore';
import { useEffect, useRef } from 'react';
import { Text, View, Dimensions, StyleSheet, Animated } from 'react-native';
import { PieChart } from 'react-native-chart-kit';

const screenWidth = Dimensions.get('window').width;

const StatsScreen = () => {
    const expenses = useExpenseStore((state) => state.expenses);

    const income = expenses
        .filter(item => item.type === 'income')
        .reduce((acc, item) => acc + item.amount, 0);

    const expense = expenses
        .filter(item => item.type === 'expense')
        .reduce((acc, item) => acc + item.amount, 0);

    const data = [
        {
            name: 'Income',
            amount: income,
            color: COLORS.income,
            legendFontColor: COLORS.income,
            legendFontSize: 14,
        },
        {
            name: 'Expense',
            amount: expense,
            color: '#EF4444',
            legendFontColor: '#EF4444',
            legendFontSize: 14,
        },
    ];

    const fadeAnim = useRef(new Animated.Value(0)).current;
    const scaleAnim = useRef(new Animated.Value(0.8)).current;

    useEffect(() => {
        Animated.parallel([
            Animated.timing(fadeAnim, {
                toValue: 1,
                duration: 600,
                useNativeDriver: true,
            }),
            Animated.spring(scaleAnim, {
                toValue: 1,
                friction: 6,
                tension: 80,
                useNativeDriver: true,
            }),
        ]).start();
    }, []);

    return (
        <View style={styles.container}>

            <Text style={styles.heading}>Chart</Text>

            <Animated.View
                style={{
                    opacity: fadeAnim,
                    transform: [{ scale: scaleAnim }],
                }}
            >
                {/* Pie Chart */}
                <PieChart
                    data={data}
                    width={screenWidth - 40}
                    height={220}
                    chartConfig={{
                        color: () => COLORS.income,
                    }}
                    accessor="amount"
                    backgroundColor="transparent"
                    paddingLeft="15"
                    absolute
                />

            </Animated.View>

            {/* Summary Card */}
            <View style={styles.card}>
                <Text style={styles.title}>Monthly Overview</Text>

                <Text style={styles.sub}>
                    Income vs Expense breakdown
                </Text>

                <View style={styles.row}>
                    <Text style={styles.income}>Income: ₹{income}</Text>
                    <Text style={styles.expense}>Expense: ₹{expense}</Text>
                </View>

                <Text style={styles.balance}>
                    Balance: ₹{income - expense}
                </Text>
            </View>

        </View>
    );
};

export default StatsScreen;

/* ---------------- STYLES ---------------- */

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#fff',
        paddingTop: 60,
        alignItems: 'center',
    },

    heading: {
        fontSize: 26,
        fontWeight: 'bold',
        marginBottom: 20,
        color: COLORS.text,
    },

    card: {
        width: '90%',
        marginTop: 20,
        backgroundColor: COLORS.background,
        padding: 20,
        borderRadius: 16,
        elevation: 4,
    },

    title: {
        fontSize: 18,
        fontWeight: 'bold',
        color: COLORS.text,
    },

    sub: {
        color: '#64748B',
        marginTop: 4,
        marginBottom: 10,
    },

    row: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        marginTop: 10,
    },

    income: {
        color: COLORS.text,
        fontWeight: 'bold',
    },

    expense: {
        color: '#EF4444',
        fontWeight: 'bold',
    },

    balance: {
        marginTop: 10,
        fontSize: 16,
        fontWeight: 'bold',
        color: COLORS.primary,
    },
});