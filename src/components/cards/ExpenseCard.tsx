import {
    Text,
    TouchableOpacity,
    View,
    StyleSheet,
} from 'react-native';

import { Ionicons } from '@expo/vector-icons';
import MaterialIcons from '@expo/vector-icons/MaterialIcons';
import { COLORS } from '@/constants/colors';
import Swipeable from 'react-native-gesture-handler/Swipeable';

interface ExpenseCardProps {
    title: string;
    category: string;
    amount: number;
    type: 'income' | 'expense';
    onDelete?: () => void;
    onEdit?: () => void;
}

const ExpenseCard = ({
    title,
    category,
    amount,
    type,
    onDelete,
    onEdit,
}: ExpenseCardProps) => {
    const renderRightActions = () => {
        return (
            <View
                style={{
                    flexDirection: 'row',
                    alignItems: 'center',
                    marginBottom: 16,
                    marginLeft: 8,
                }}
            >

                {/* Edit */}
                <TouchableOpacity
                    onPress={onEdit}
                    style={{
                        backgroundColor: '#2563EB',
                        justifyContent: 'center',
                        alignItems: 'center',
                        width: 80,
                        height: '80%',
                        borderTopLeftRadius: 20,
                        borderBottomLeftRadius: 20,
                    }}
                >
                    <Ionicons
                        name="create-outline"
                        size={24}
                        color="white"
                    />

                    <Text
                        style={{
                            color: 'white',
                            marginTop: 4,
                            fontWeight: '600',
                        }}
                    >
                        Edit
                    </Text>
                </TouchableOpacity>

                {/* Delete */}
                <TouchableOpacity
                    onPress={onDelete}
                    style={{
                        backgroundColor: '#EF4444',
                        justifyContent: 'center',
                        alignItems: 'center',
                        width: 80,
                        height: '80%',
                        borderTopRightRadius: 20,
                        borderBottomRightRadius: 20,
                    }}
                >
                    <Ionicons
                        name="trash-outline"
                        size={24}
                        color="white"
                    />

                    <Text
                        style={{
                            color: 'white',
                            marginTop: 4,
                            fontWeight: '600',
                        }}
                    >
                        Delete
                    </Text>
                </TouchableOpacity>

            </View>
        );
    };
    return (
        <TouchableOpacity
            activeOpacity={0.9}
            onLongPress={onEdit}
        >
            <Swipeable
                renderRightActions={renderRightActions}
            >
                <View style={styles.card}>

                    {/* Left */}
                    <View style={styles.left}>

                        <View
                            style={[
                                styles.iconCircle,
                                {
                                    backgroundColor:
                                        type === 'income'
                                            ? '#DCFCE7'
                                            : '#FEE2E2',
                                },
                            ]}
                        >
                            <Ionicons
                                name={
                                    type === 'income'
                                        ? 'arrow-down'
                                        : 'arrow-up'
                                }
                                size={24}
                                color={
                                    type === 'income'
                                        ? '#16A34A'
                                        : '#DC2626'
                                }
                            />
                        </View>

                        <View>
                            <Text style={styles.title}>
                                {title}
                            </Text>

                            <Text style={styles.category}>
                                {category}
                            </Text>
                        </View>
                    </View>

                    {/* Right */}
                    <View style={styles.right}>
                        <Text
                            style={[
                                styles.amount,
                                {
                                    color:
                                        type === 'income'
                                            ? '#16A34A'
                                            : '#DC2626',
                                },
                            ]}
                        >
                            {type === 'income' ? '+' : '-'}₹{amount}
                        </Text>

                        {/* <View style={{ flexDirection: 'row' }}>
                            <TouchableOpacity
                                onPress={onDelete}
                                style={styles.deleteBtn}
                            >
                                <Ionicons
                                    name="trash-outline"
                                    size={24}
                                    color="#94A3B8"
                                />
                            </TouchableOpacity>
                            <TouchableOpacity onPress={onEdit} style={{ marginTop: 8 }}>
                                <MaterialIcons name="edit" size={24} color="#94A3B8" />
                            </TouchableOpacity>
                        </View> */}
                    </View>
                </View>
            </Swipeable>

        </TouchableOpacity>

    );
};

export default ExpenseCard;

/* ---------------- STYLES ---------------- */

const styles = StyleSheet.create({
    card: {
        backgroundColor: COLORS.card,
        borderRadius: 24,
        padding: 16,
        marginBottom: 16,
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',

        // shadow for Android
        elevation: 3,

        // shadow for iOS
        shadowColor: '#000',
        shadowOpacity: 0.1,
        shadowRadius: 6,
        shadowOffset: { width: 0, height: 2 },
    },

    left: {
        flexDirection: 'row',
        alignItems: 'center',
    },

    iconCircle: {
        height: 56,
        width: 56,
        borderRadius: 28,
        justifyContent: 'center',
        alignItems: 'center',
        marginRight: 16,
    },

    title: {
        fontSize: 18,
        fontWeight: 'bold',
        color: '#1E293B',
    },

    category: {
        color: '#94A3B8',
        marginTop: 4,
    },

    right: {
        alignItems: 'flex-end',
    },

    amount: {
        fontSize: 18,
        fontWeight: 'bold',
    },

    deleteBtn: {
        marginTop: 8,
    },
});