import { Alert, Modal, Pressable, StyleSheet, Text, TextInput, View } from 'react-native'
import React, { useEffect, useState } from 'react'
import AsyncStorage from '@react-native-async-storage/async-storage';
import User from '../Models/user'
import { Checkbox } from 'react-native-paper';


export default function LoginSignUp({ navigation }) {

    const [loginModal, setLogin] = useState(true);
    const [signUpModal, setSignUp] = useState(false);
    const [remarks, setRemarks] = useState('');
    const [gender, setGender] = useState('Male');
    const [username, setusername] = useState('');
    const [password, setPassword] = useState('');
    const [termsConditions, setTermsConditions] = useState(false);
    const [user, setUser] = useState();
    


    const registerUser = async () => {
        if (!username.trim() || !password) {
            setRemarks('Please Fill all the Fields')
            return;
        }
        if (!termsConditions) {
            setRemarks('Accept terms and Conditions')
            return;
        }
        if (await userExists()) {
            setRemarks('username already Exists')
            return
        }
        const newUser =
            JSON.stringify(new User(username.trim(), password, gender, []));
        await AsyncStorage.setItem(`${username.trim()}`, newUser);
        setRemarks('Account Created Successfully.')        
        setSignUp(false)
        setLogin(true)        
    }

    useEffect(() => {
        checkSession();
    }, [])


    const verifyUser = async () => {
        let user = await AsyncStorage.getItem(`${username.trim()}`);
        if (user != null) {
            user = JSON.parse(user);
            if (user.username == username.trim() && user.password == password) {
                setLogin(false)
                navigation.replace('Dashboard', user)
                await AsyncStorage.setItem('Session', JSON.stringify(user))
            }
            else {
                Alert.alert('Warning', 'Invalid Credentials')
            }
        }
        else {
            Alert.alert('Warning', 'Invalid Credentials')
        }
    }

    const checkSession = async () => {
        const userJson = await AsyncStorage.getItem('Session');
        if (userJson != null) {
            setLogin(false)
            navigation.replace('Dashboard', JSON.parse(userJson))
        }
    }

    const userExists = async () => {
        let allKeys = await AsyncStorage.getAllKeys();
        let exists = allKeys.find(v => v == username.trim())
        console.log(exists)
        if (exists != null)
            return true
        return false
    }



    return (
        <View style={{ flex: 1 }}>
            <View style={{
                height: '100%',
                backgroundColor: '#1e5371',
            }}>
                <View style={
                    {
                        height: 200, width: 200,
                        borderRadius: 100, backgroundColor: '#956e33',
                        position: 'absolute',
                        top: -25,
                        right: -45
                    }}>
                    <View style={
                        {
                            height: 130, width: 130,
                            borderRadius: 100, backgroundColor: '#9fa72a',
                            position: 'absolute',
                            top: 250,
                            right: 100
                        }}></View>
                </View>
                <Text style={{
                    color: 'white',
                    position: 'absolute',
                    top: 90,
                    left: 30,
                    fontSize: 40,
                    fontWeight: 'bold'
                }}>
                    Expense{'\n'}Tracker
                </Text>
                <Text style={{
                    color: 'white',
                    position: 'absolute',
                    top: 200,
                    left: 30,
                    fontSize: 18
                }}>
                    Know where your Money{'\n'}Goes.
                </Text>
                <View style={{
                    height: '100%',
                    width: '100%',
                    borderRadius: 20,
                    marginTop: 265,
                    borderTopLeftRadius: 20,
                    borderTopRightRadius: 20,
                    backgroundColor: 'white',
                    padding: 25
                }}></View>
            </View>

            <Modal
                transparent={true}
                animationType='slide'
                visible={loginModal}>
                <View style={{
                    height: '100%',
                    width: '100%',
                    borderRadius: 20,
                    marginTop: 265,
                    borderBottomLeftRadius: 20,
                    borderBottomRightRadius: 20,
                    backgroundColor: 'white',
                    padding: 25
                }}>
                    <Text
                        style={
                            {
                                fontSize: 40, textAlign: 'center',
                                fontWeight: 'bold'
                            }}>
                        Login</Text>
                    <Text style={ss.label}>
                        username
                    </Text>
                    <TextInput
                        onChangeText={setusername}
                        style={ss.inputStyle}
                        placeholder='username'
                        placeholderTextColor={'gray'}
                    />
                    <Text style={ss.label}>
                        Password
                    </Text>
                    <TextInput
                        onChangeText={setPassword}
                        style={ss.inputStyle}
                        placeholder='Password'
                        placeholderTextColor={'gray'}
                    />

                    <Text
                        style={{ margin: 5, fontSize: 16, color: '#ce2121' }}>
                        {remarks}
                    </Text>
                    <Pressable onPress={verifyUser}
                        style={
                            {
                                backgroundColor: '#1e5371',
                                borderRadius: 10,
                                height: 50
                            }}>
                        <Text style={
                            {
                                fontSize: 20, color: 'white',
                                textAlign: 'center', marginTop: 9,
                                fontWeight: 'bold'
                            }}>Login</Text>
                    </Pressable>

                    <Pressable
                        onPress={() => {
                            setLogin(false)
                            setSignUp(true)
                            setRemarks('')
                        }}
                        style={{
                            borderWidth: 2,
                            marginTop: 5,
                            borderRadius: 10,
                            height: 50,
                            borderColor: '#b3b3b3',
                        }}>
                        <Text style={
                            {
                                fontSize: 20,
                                textAlign: 'center', marginTop: 9,
                                fontWeight: 'bold'
                            }}>Register</Text>
                    </Pressable>
                </View>
            </Modal>
            <Modal
                transparent={true}
                visible={signUpModal}>
                <View style={{
                    height: '100%',
                    width: '100%',
                    borderRadius: 20,
                    marginTop: 265,
                    borderBottomLeftRadius: 20,
                    borderBottomRightRadius: 20,
                    backgroundColor: 'white',
                    padding: 25
                }}>
                    <Text
                        style={
                            {
                                fontSize: 40, textAlign: 'center',
                                fontWeight: 'bold'
                            }}>
                        SignUp</Text>
                    <Text style={ss.label}>
                        username
                    </Text>
                    <TextInput
                        onChangeText={setusername}
                        style={ss.inputStyle}
                        placeholder='Choose username'
                        placeholderTextColor={'gray'}
                    />
                    <Text style={ss.label}>
                        Password
                    </Text>
                    <TextInput
                        onChangeText={setPassword}
                        style={ss.inputStyle}
                        placeholder='Choose Password'
                        placeholderTextColor={'gray'}
                    />

                    <Text style={ss.label}>Gender</Text>

                    <View style={{ flexDirection: 'row', gap: 10 }}>
                        <Pressable
                            style={{
                                borderWidth: 2, borderColor: '#b3b3b3', borderRadius: 20,
                                backgroundColor: gender == 'Male' ? '#1e5371' : 'white',
                            }}
                            onPress={() => {
                                setGender('Male')
                            }}>
                            <View
                                style={{
                                    height: 40, width: 80,
                                    justifyContent: 'center', alignItems: 'center'
                                }}>
                                <Text style={{ color: gender == 'Male' ? 'white' : '#1e5371' }}>Male</Text>
                            </View>
                        </Pressable>
                        <Pressable
                            style={{
                                borderWidth: 2, borderColor: '#b3b3b3', borderRadius: 20,
                                backgroundColor: gender == 'Female' ? '#1e5371' : 'white',
                            }}
                            onPress={() => {
                                setGender('Female')
                            }}>
                            <View
                                style={{
                                    height: 40, width: 80,
                                    justifyContent: 'center', alignItems: 'center'
                                }}>
                                <Text style={{ color: gender == 'Female' ? 'white' : '#1e5371' }}>Female</Text>
                            </View>
                        </Pressable>
                    </View>
                    <View style={{ flexDirection: 'row', gap: 10 }}>
                        <Checkbox
                            onPress={() => setTermsConditions(!termsConditions)}
                            status={termsConditions ? 'checked' : 'a'} />
                        <Text style={ss.label}>Accept Terms and Conditions</Text>
                    </View>

                    <Text
                        style={{ margin: 5, fontSize: 16, color: '#ce2121' }}>
                        {remarks}
                    </Text>

                    <Pressable onPress={registerUser}
                        style={
                            {
                                backgroundColor: '#1e5371',
                                borderRadius: 10,
                                height: 50
                            }}>
                        <Text style={
                            {
                                fontSize: 20, color: 'white',
                                textAlign: 'center', marginTop: 9,
                                fontWeight: 'bold'
                            }}>Register</Text>
                    </Pressable>

                    <Pressable
                        onPress={() => {
                            setSignUp(false)
                            setLogin(true)
                            setRemarks('')
                        }}
                        style={{
                            borderWidth: 2,
                            marginTop: 5,
                            borderRadius: 10,
                            height: 50,
                            borderColor: '#b3b3b3',
                        }}>
                        <Text style={
                            {
                                fontSize: 20,
                                textAlign: 'center', marginTop: 9,
                                fontWeight: 'bold'
                            }}>Cancel</Text>
                    </Pressable>
                </View>
            </Modal>
        </View>
    )
}

const ss = StyleSheet.create({
    label: {
        fontSize: 16,
        color: 'gray',
        fontWeight: 'bold',
        marginBottom: 5,
        marginTop: 5
    },
    inputStyle: {
        borderRadius: 10,
        borderWidth: 2,
        borderColor: '#b3b3b3',
        padding: 8,
        height: 50,
        color: 'black'
    }

})