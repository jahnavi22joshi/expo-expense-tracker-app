import { useEffect, useState } from 'react';
import {
    Text,
    TextInput,
    TouchableOpacity,
    View,
    StyleSheet,
    TouchableWithoutFeedback,
    Keyboard,
} from 'react-native';

import { useExpenseStore } from '../store/expenseStore';
import { useRoute } from '@react-navigation/native';
import Toast from 'react-native-toast-message';
import { COLORS } from '@/constants/colors';


const AddExpenseScreen = ({ navigation }: any) => {

    const [title, setTitle] = useState('');
    const [amount, setAmount] = useState('');
    const [type, setType] = useState<'income' | 'expense'>('expense');
    const [showUndo, setShowUndo] = useState(false);
    const route = useRoute<any>();
    const addExpense = useExpenseStore((state) => state.addExpense);
    const updateExpense = useExpenseStore((state) => state.updateExpense);
    const undoUpdate = useExpenseStore((state) => state.undoUpdate);
    const isDisabled =
        !title.trim() || !amount.trim();

    const mode = route.params?.mode;
    const editItem = route.params?.item;

    useEffect(() => {
        if (mode === 'edit' && editItem) {
            setTitle(editItem.title);
            setAmount(editItem.amount.toString());
            setType(editItem.type);
        }
    }, [mode, editItem]);

    const handleSave = () => {
        if (!title || !amount) return;

        const expense = {
            id: mode === 'edit' ? editItem.id : Date.now().toString(),
            title,
            amount: Number(amount),
            category: 'General',
            type,
        };

        if (mode === 'edit') {
            updateExpense(expense);

            Toast.show({
                type: 'success',
                text1: 'Transaction Updated',
                text2: 'Tap undo to revert changes',
                visibilityTime: 6000,
                props: {
                    onUndo: () => {
                        undoUpdate();
                        Toast.show({
                            type: 'success',
                            text1: 'Undo Successful',
                            text2: 'Previous data restored',
                        });
                    },
                },
            });
        } else {
            addExpense(expense);

            Toast.show({
                type: 'success',
                text1: 'Transaction Added',
                text2: 'Saved successfully',
            });
        }

        navigation.navigate('Tabs', { screen: 'Home' });
    };
    return (
        <TouchableWithoutFeedback
            onPress={Keyboard.dismiss}
        >
            <View style={styles.container}>

                {/* Heading */}
                <Text style={styles.heading}>
                    {mode === 'edit' ? 'Edit Transaction' : 'Add Transaction'}
                </Text>

                {/* Title */}
                <View style={styles.field}>
                    <Text style={styles.label}>Title</Text>

                    <TextInput
                        placeholder="Enter title"
                        value={title}
                        onChangeText={setTitle}
                        style={styles.input}
                    />
                </View>

                {/* Type Toggle */}
                <View style={styles.row}>

                    {/* Income */}
                    <TouchableOpacity
                        onPress={() => setType('income')}
                        style={[
                            styles.toggleBtn,
                            {
                                backgroundColor:
                                    type === 'income'
                                        ? COLORS.income
                                        : '#E2E8F0',
                                marginRight: 8,
                            },
                        ]}
                    >
                        <Text
                            style={[
                                styles.toggleText,
                                {
                                    color:
                                        type === 'income'
                                            ? '#fff'
                                            : '#334155',
                                },
                            ]}
                        >
                            Income
                        </Text>
                    </TouchableOpacity>

                    {/* Expense */}
                    <TouchableOpacity
                        onPress={() => setType('expense')}
                        style={[
                            styles.toggleBtn,
                            {
                                backgroundColor:
                                    type === 'expense'
                                        ? '#EF4444'
                                        : '#E2E8F0',
                            },
                        ]}
                    >
                        <Text
                            style={[
                                styles.toggleText,
                                {
                                    color:
                                        type === 'expense'
                                            ? '#fff'
                                            : '#334155',
                                },
                            ]}
                        >
                            Expense
                        </Text>
                    </TouchableOpacity>
                </View>

                {/* Amount */}
                <View style={styles.field}>
                    <Text style={styles.label}>Amount</Text>

                    <TextInput
                        placeholder="Enter amount"
                        keyboardType="numeric"
                        value={amount}
                        onChangeText={setAmount}
                        style={styles.input}
                    />
                </View>

                {/* Save Button */}
                <TouchableOpacity
                    disabled={isDisabled}
                    onPress={handleSave}
                    activeOpacity={0.8}
                    style={[
                        styles.saveBtn,
                        {
                            backgroundColor: isDisabled
                                ? '#94A3B8'
                                : type === 'income'
                                    ? COLORS.income
                                    : '#EF4444',

                            opacity: isDisabled ? 0.7 : 1,
                        },
                    ]}
                >
                    <Text
                        style={{
                            color: 'white',
                            fontSize: 18,
                            fontWeight: 'bold',
                        }}
                    >
                        {mode === 'edit'
                            ? 'Update Transaction'
                            : 'Save Transaction'}
                    </Text>
                </TouchableOpacity>
            </View>
        </TouchableWithoutFeedback>

    );
};

export default AddExpenseScreen;

/* ---------------- STYLES ---------------- */

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: COLORS.card,
        paddingHorizontal: 20,
        paddingTop: 60,
    },

    heading: {
        fontSize: 28,
        fontWeight: 'bold',
        color: '#000000',
        marginBottom: 32,
    },

    field: {
        marginBottom: 20,
    },

    label: {
        fontSize: 16,
        fontWeight: '600',
        marginBottom: 8,
        color: '#334155',
    },

    input: {
        backgroundColor: '#F1F5F9',
        padding: 16,
        borderRadius: 16,
        fontSize: 16,
    },

    row: {
        flexDirection: 'row',
        marginBottom: 24,
    },

    toggleBtn: {
        flex: 1,
        paddingVertical: 16,
        borderRadius: 16,
        alignItems: 'center',
    },

    toggleText: {
        fontWeight: 'bold',
    },

    selectedText: {
        color: '#475569',
        marginBottom: 20,
    },

    saveBtn: {
        padding: 16,
        borderRadius: 16,
        alignItems: 'center',
    },

    saveText: {
        color: 'white',
        fontSize: 18,
        fontWeight: 'bold',
    },
});