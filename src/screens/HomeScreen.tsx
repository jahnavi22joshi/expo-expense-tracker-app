import React, { useMemo, useRef, useState } from 'react';
import {
    ScrollView,
    Text,
    TouchableOpacity,
    View,
    StyleSheet,
    Alert,
} from 'react-native';

import { Ionicons } from '@expo/vector-icons';
import { useNavigation } from '@react-navigation/native';

import ExpenseCard from '../components/cards/ExpenseCard';
import { useExpenseStore } from '../store/expenseStore';
import { COLORS } from '@/constants/colors';
import { formatCurrency } from '@/utils/helpers';
import {
    BottomSheetModal,
    BottomSheetModalProvider,
} from '@gorhom/bottom-sheet';


const HomeScreen = () => {
    const navigation = useNavigation<any>();

    const expenses = useExpenseStore((state) => state.expenses);
    const deleteExpense = useExpenseStore((state) => state.deleteExpense);

    // Total Income
    const totalIncome = expenses
        .filter((item) => item.type === 'income')
        .reduce((acc, item) => acc + item.amount, 0);

    // Total Expense
    const totalExpense = expenses
        .filter((item) => item.type === 'expense')
        .reduce((acc, item) => acc + item.amount, 0);

    // Balance
    const totalBalance =
        totalIncome <= 0 ? 0 : totalIncome - totalExpense;

    return (
        <View style={styles.container}>

            {/* Header */}
            <View style={styles.header}>

                {/* Top Row */}
                <View style={styles.topRow}>
                    <Text style={styles.title}>
                        Expense Tracker
                    </Text>
                </View>

                {/* Balance Card */}
                <View style={styles.balanceCard}>
                    <Text style={styles.label}>Total Balance</Text>

                    <Text style={styles.balanceText}>
                        {formatCurrency(totalBalance)}
                    </Text>

                    <View style={styles.row}>
                        <View style={styles.flex}>
                            <Text style={styles.subLabel}>Income</Text>
                            <Text style={styles.incomeText}>
                                +{formatCurrency(totalIncome)}
                            </Text>
                        </View>

                        <View style={styles.flexRight}>
                            <Text style={styles.subLabel}>Expense</Text>
                            <Text style={styles.expenseText}>
                                -{formatCurrency(totalExpense)}
                            </Text>
                        </View>
                    </View>
                </View>
            </View>

            {/* Content */}
            <ScrollView
                showsVerticalScrollIndicator={false}
                contentContainerStyle={styles.scrollContent}
            >

                {/* Recent Transactions */}
                <View style={styles.sectionHeader}>
                    <Text style={styles.sectionTitle}>
                        Recent Transactions
                    </Text>
                </View>

                {/* Empty State */}
                {expenses.length === 0 && (
                    <View style={styles.emptyBox}>
                        <Ionicons
                            name="wallet-outline"
                            size={70}
                            color="#94A3B8"
                        />

                        <Text style={styles.emptyTitle}>
                            No Transactions Yet
                        </Text>

                        <Text style={styles.emptyDesc}>
                            Tap the + button to add your first expense
                        </Text>
                    </View>
                )}

                {/* Expense List */}
                {expenses.map((item) => (
                    <ExpenseCard
                        key={item.id}
                        id={item.id}
                        title={item.title}
                        category={item.category}
                        amount={item.amount}
                        type={item.type}
                        onDelete={() => {
                            Alert.alert(
                                'Delete Transaction',
                                'Are you sure you want to delete this transaction?',
                                [
                                    {
                                        text: 'Cancel',
                                        style: 'cancel',
                                    },
                                    {
                                        text: 'Delete',
                                        style: 'destructive',
                                        onPress: () => deleteExpense(item.id),
                                    },
                                ]
                            );
                        }}
                        onEdit={() =>
                            navigation.navigate('AddExpense', {
                                mode: 'edit',
                                item,
                            })
                        }
                    />
                ))}
            </ScrollView>

            {/* Floating Button */}
            <TouchableOpacity
                onPress={() => navigation.navigate('AddExpense')}
                activeOpacity={0.8}
                style={styles.fab}
            >
                <Ionicons name="add" size={34} color="white" />
            </TouchableOpacity>
        </View>

    );
};

export default HomeScreen;

/* ---------------- STYLES ---------------- */

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#F1F5F9',
    },

    header: {
        backgroundColor: COLORS.primary,
        paddingTop: 40,
        paddingBottom: 40,
        paddingHorizontal: 20,
        borderBottomLeftRadius: 40,
        borderBottomRightRadius: 40,
    },

    topRow: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
    },

    title: {
        color: 'white',
        fontSize: 34,
        fontWeight: 'bold',
    },

    iconCircle: {
        height: 56,
        width: 56,
        borderRadius: 28,
        backgroundColor: 'rgba(255,255,255,0.2)',
        justifyContent: 'center',
        alignItems: 'center',
    },

    balanceCard: {
        backgroundColor: 'white',
        borderRadius: 24,
        padding: 20,
        marginTop: 32,
    },

    label: {
        color: '#64748B',
        fontSize: 16,
    },

    balanceText: {
        color: COLORS.text,
        fontSize: 32,
        fontWeight: 'bold',
        marginTop: 8,
    },

    row: {
        flexDirection: 'row',
        marginTop: 24,
    },

    flex: {
        flex: 1,
    },

    flexRight: {
        flex: 1,
        alignItems: 'flex-end',
    },

    subLabel: {
        color: '#94A3B8',
    },

    incomeText: {
        color: COLORS.text,
        fontSize: 18,
        fontWeight: 'bold',
        marginTop: 4,
    },

    expenseText: {
        color: '#EF4444',
        fontSize: 18,
        fontWeight: 'bold',
        marginTop: 4,
    },

    scrollContent: {
        paddingHorizontal: 16,
        paddingBottom: 120,
        marginTop: 40,
    },

    summaryRow: {
        flexDirection: 'row',
        marginBottom: 24,
    },

    sectionHeader: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        marginBottom: 16,
    },

    sectionTitle: {
        fontSize: 22,
        fontWeight: 'bold',
        color: '#1E293B',
    },

    seeAll: {
        color: COLORS.primary,
        fontWeight: '600',
    },

    emptyBox: {
        backgroundColor: 'white',
        borderRadius: 24,
        padding: 40,
        alignItems: 'center',
        marginTop: 20,
    },

    emptyTitle: {
        fontSize: 20,
        fontWeight: 'bold',
        marginTop: 20,
        color: '#334155',
    },

    emptyDesc: {
        color: '#64748B',
        textAlign: 'center',
        marginTop: 8,
        lineHeight: 22,
    },

    fab: {
        position: 'absolute',
        bottom: 32,
        right: 24,
        backgroundColor: COLORS.primary,
        height: 64,
        width: 64,
        borderRadius: 32,
        justifyContent: 'center',
        alignItems: 'center',
        elevation: 10,
    },
});