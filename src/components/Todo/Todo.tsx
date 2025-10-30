import { useState, useEffect } from 'react';
import {
    StyleSheet,
    Text,
    TextInput,
    View,
    FlatList,
    TouchableOpacity,
    Pressable,
} from 'react-native';
import AsyncStorage from '@amazon-devices/react-native-async-storage__async-storage';
import { Goal } from './Todo.interface';

export const Todo = () => {
    const [enteredGoalText, setEnteredGoalText] = useState<string>('');
    const [courseGoals, setCourseGoals] = useState<Goal[]>([]);
    const [editGoalId, setEditGoalId] = useState<string | null>(null);
    const [isFocused, setIsFocused] = useState<boolean>(false);
    const [addBtnIsFocused, setAddBtnIsFocused] = useState<boolean>(false);

    useEffect(() => {
        getData();
    }, []);

    const goalInputHandler = (text: string) => setEnteredGoalText(text);

    const addGoalHandler = async () => {
        if (enteredGoalText.trim().length === 0) return;

        if (editGoalId) {
            const updatedGoals = courseGoals.map((goal) =>
                goal.id === editGoalId ? { ...goal, text: enteredGoalText } : goal
            );
            setCourseGoals(updatedGoals);
            await storeData(updatedGoals);
            setEditGoalId(null);
        } else {
            const newGoal: Goal = {
                id: Date.now().toString(),
                text: enteredGoalText,
                completed: false,
            };
            const updatedGoals = [...courseGoals, newGoal];
            setCourseGoals(updatedGoals);
            await storeData(updatedGoals);
        }
        setEnteredGoalText('');
    };

    const toggleComplete = async (id: string) => {
        const updatedGoals = courseGoals.map((goal) =>
            goal.id === id ? { ...goal, completed: !goal.completed } : goal
        );
        setCourseGoals(updatedGoals);
        await storeData(updatedGoals);
    };

    const deleteGoal = async (id: string) => {
        const updatedGoals = courseGoals.filter((goal) => goal.id !== id);
        setCourseGoals(updatedGoals);
        await storeData(updatedGoals);
    };

    const editGoal = (goal: Goal) => {
        setEnteredGoalText(goal.text);
        setEditGoalId(goal.id);
    };

    const storeData = async (goals: Goal[]) => {
        try {
            await AsyncStorage.setItem('my-goals', JSON.stringify(goals));
        } catch (e) {
            console.log('Error while storing data', e);
        }
    };

    const getData = async () => {
        try {
            const value = await AsyncStorage.getItem('my-goals');
            if (value) {
                const parsedGoals = JSON.parse(value);
                setCourseGoals(parsedGoals);
            }
        } catch (e) {
            console.log('Error while fetching data', e);
        }
    };

    const renderGoalItem = ({ item }: { item: Goal }) => (
        <View style={styles.goalRow}>
            <TouchableOpacity
                onPress={() => toggleComplete(item.id)}
                style={[
                    styles.circle,
                    item.completed && styles.circleCompleted,
                ]}
            >
                {item.completed && <Text style={styles.check}>✔</Text>}
            </TouchableOpacity>

            <TouchableOpacity style={{ flex: 1 }} onPress={() => editGoal(item)}>
                <Text
                    style={[
                        styles.goalText,
                        item.completed && styles.completedText,
                    ]}
                >
                    {item.text}
                </Text>
            </TouchableOpacity>

            <TouchableOpacity onPress={() => deleteGoal(item.id)}>
                <Text style={styles.delete}>✕</Text>
            </TouchableOpacity>
        </View>
    );

    return (
        <View style={styles.container}>
            <View style={styles.card}>
                <Text style={styles.heading}>To-Do List 📝</Text>

                <View style={styles.inputRow}>
                    <TextInput
                        style={[
                            styles.textInput,
                            isFocused && styles.textInputFocused, // apply when focused
                        ]}
                        placeholder="Add your task"
                        placeholderTextColor="#999"
                        onChangeText={goalInputHandler}
                        value={enteredGoalText}
                        onFocus={() => setIsFocused(true)}
                        onBlur={() => setIsFocused(false)}
                    />
                    <Pressable
                        onPress={addGoalHandler}
                        style={[styles.addButton,
                            addBtnIsFocused && styles.addBtnIsFocused,
                        ]}
                        onFocus={()=>setAddBtnIsFocused(true)}
                        onBlur={()=>setAddBtnIsFocused(false)}
                    >
                        <Text style={styles.addText}
                        >
                            {editGoalId ? 'Update' : 'Add'}
                        </Text>
                    </Pressable>
                </View>

                <FlatList
                    data={courseGoals}
                    keyExtractor={(item) => item.id}
                    renderItem={renderGoalItem}
                    contentContainerStyle={styles.listContainer}
                />
            </View>
        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
        paddingHorizontal: 20,
        backgroundColor: '#4c4177',
    },
    card: {
        width: '100%',
        maxWidth: 700,
        flex: 1,
        maxHeight: '70%',
        backgroundColor: '#fff',
        borderRadius: 16,
        padding: 20,
        shadowColor: '#000',
        shadowOpacity: 0.2,
        shadowOffset: { width: 0, height: 5 },
        shadowRadius: 10,
        elevation: 10,
    },
    heading: {
        fontSize: 22,
        fontWeight: '700',
        color: '#333',
        marginBottom: 16,
    },
    inputRow: {
        flexDirection: 'row',
        alignItems: 'center',
        marginBottom: 20,
    },
    textInput: {
        borderWidth: 2,
        borderColor: '#ddd',
        flex: 1,
        backgroundColor: '#f3f3f3',
        borderRadius: 25,
        paddingVertical: 10,
        paddingHorizontal: 20,
        fontSize: 16,
        color: '#333',
    },
    textInputFocused: {
        borderColor: '#FF6F61',
    },
    addBtnIsFocused: {
        borderWidth: 2,
        borderColor: '#ddd',
        shadowColor: '#000',
        shadowOpacity: 0.3,
        shadowOffset: { width: 2, height: 3 },
        shadowRadius: 5,
        elevation: 5,
    },
    addButton: {
        backgroundColor: '#FF6F61',
        paddingHorizontal: 20,
        paddingVertical: 10,
        borderRadius: 25,
        marginLeft: 10,
    },
    addText: {
        color: '#fff',
        fontWeight: '600',
        fontSize: 16,
    },
    listContainer: {
        flex: 1,
        paddingBottom: 40,
    },
    goalRow: {
        flexDirection: 'row',
        alignItems: 'center',
        marginBottom: 12,
    },
    circle: {
        width: 24,
        height: 24,
        borderRadius: 100,
        borderWidth: 2,
        borderColor: '#FF6F61',
        marginRight: 12,
        justifyContent: 'center',
        alignItems: 'center',
    },
    circleCompleted: {
        backgroundColor: '#FF6F61',
        borderColor: '#FF6F61',
    },
    check: {
        color: '#fff',
        fontSize: 14,
        fontWeight: 'bold',
    },
    goalText: {
        fontSize: 16,
        color: '#333',
    },
    completedText: {
        textDecorationLine: 'line-through',
        color: '#888',
    },
    delete: {
        marginLeft: 10,
        fontSize: 18,
        color: '#FF6F61',
        fontWeight: 'bold',
    },
});
