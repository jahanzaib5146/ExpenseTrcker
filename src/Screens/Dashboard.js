import { Alert, FlatList, Modal, Pressable, StyleSheet, Text, TextInput, View } from 'react-native'
import React, { useEffect, useState } from 'react'
import AsyncStorage from '@react-native-async-storage/async-storage';
import { Dropdown } from 'react-native-element-dropdown';
import User from '../Models/user';
import { Icon } from 'react-native-paper';

export default function Dashboard({ navigation, route }) {

  let data = route.params;
  const [totalAmount, setTotalAmount] = useState(0)
  const [expenses, setExpenses] = useState([])
  const [highest, setHighest] = useState(0)
  const [isEditing, setEditing] = useState(false);

  const [categories, setCategories] = useState([
    { value: 'Food', label: 'Food' },
    { value: 'Mobile', label: 'Mobile' },
    { value: 'Fuel', label: 'Fuel' },
    { value: 'Shopping', label: 'Shopping' },
    { value: 'Health', label: 'Health' },
    { value: 'Utility Bills', label: 'Utility Bills' },
    { value: 'other', label: 'other' },
  ])


  const [expTitle, setTitle] = useState('')
  const [expAmount, setAmount] = useState(0)
  const [expCategory, setCategory] = useState()
  const [payMethod, setMethod] = useState('Cash')
  const [description, setDescription] = useState('')
  const [date, setDate] = useState('')
  const [addModal, setAddModal] = useState(false);
  const [remarks, setRemarks] = useState('');
  const [copiedTitle, setCopiedTitle] = useState('');
  const [copiedCat, setCopiedCat] = useState('');


  const dateRegex = /^\d{4}-(0[1-9]|1[0-2])-(0[1-9]|[12]\d|3[01])$/;


  const editExpense = (title,cat) => {

    if (!expTitle.trim() || !expAmount || !expCategory || !date) {
      setRemarks('Please Input all Values')
      return
    }

    if (!dateRegex.test(date.trim())) {
      setRemarks('Invalid Date Format')
      return
    }

    let index = expenses.findIndex(e => e.expTitle == title && e.expCategory == cat)
    if (index == -1) Alert.alert('Not Found')
    let newExp = [...expenses];
    newExp[index].expTitle = expTitle
    newExp[index].expAmount = expAmount
    newExp[index].expCategory = expCategory
    newExp[index].payMethod = payMethod
    newExp[index].description = description
    newExp[index].date = date
    updateUser(newExp)
  }


  useEffect(() => {
    calc()
  }, [expenses,isEditing])


  const clearFields = () => {
    setTitle('')
    setAmount(0)
    setCategory('')
    setMethod('Cash')
    setDescription('')
    setDate('')
    setRemarks('')
  }

  const displayExpense = ({ item }) => {
    return (
      <View style={{ height: 80, borderRadius: 10, borderWidth: 1, marginTop: 10, backgroundColor: 'white' }}>
        <View style={{ flexDirection: 'row', alignItems: 'center', height: 80 }}>
          <View style={
            {
              backgroundColor: '#c2dbea',
              height: 50, width: 50, borderRadius: 10, marginLeft: 10,
              justifyContent: 'center',
              alignItems: 'center'
            }}>
            <Icon source='wallet' size={30} color='#1e5371' />
          </View>

          <View style={{ marginLeft: 10, width: 140 }}>
            <Text style={{ fontSize: 18, fontWeight: 'bold' }}>{item.expTitle}</Text>
            <Text style={{ color: 'gray' }}>{item.expCategory} -
              {' '}{item.payMethod}{'\n'}{item.date}</Text>
          </View>

          <View style={{}}>
            <Text style={{ fontSize: 18, fontWeight: 'bold', marginLeft: 5, marginBottom: 8 }}>Rs.{Number(item.expAmount).toLocaleString()}</Text>
            <View style={{ flexDirection: 'row', gap: 5 }}>
              <Pressable onPress={() => {
                setEditing(true);
                setTitle(item.expTitle)
                setAmount(item.expAmount)
                setCategory(item.expCategory)
                setMethod(item.payMethod)
                setDescription(item.description)
                setDate(item.date)
                setAddModal(true);

                setCopiedTitle(item.expTitle)
                setCopiedCat(item.expCategory)
              }}
                style={
                  {
                    borderColor: '#1e5371',
                    borderWidth: 1,
                    borderRadius: 50,
                    height: 30, width: 50
                  }}>
                <Text style={
                  {
                    fontSize: 12, color: '#1e5371',
                    textAlign: 'center', marginTop: 5,
                    fontWeight: 'bold'
                  }}>Edit</Text>
              </Pressable>

              <Pressable onPress={() => {
                deleteExpense(item.expTitle, item.expCategory);
              }}
                style={
                  {
                    borderColor: 'crimson',
                    borderWidth: 1,
                    borderRadius: 50,
                    height: 30, width: 50
                  }}>
                <Text style={
                  {
                    fontSize: 12, color: 'crimson',
                    textAlign: 'center', marginTop: 5,
                    fontWeight: 'bold'
                  }}>Delete</Text>
              </Pressable>
            </View>
          </View>
        </View>
      </View>
    );
  }


  const addExpense = () => {
    if (!expTitle.trim() || !expAmount || !expCategory || !date) {
      setRemarks('Please Input all Values')
      return
    }

    if (!dateRegex.test(date.trim())) {
      setRemarks('Invalid Date Format')
      return
    }

    let updateExp = [...expenses, {
      expTitle, expAmount, expCategory, payMethod, description, date
    }];
    setExpenses(updateExp)
    console.log('exp', expenses)
    updateUser(updateExp);
    setAddModal(false)
    clearFields();

  }

  const updateUser = async (updateExp) => {
    let user = JSON.stringify(
      new User(data.username, data.password, data.gender, updateExp)
    )
    await AsyncStorage.setItem(`${data.username}`, user)
    await AsyncStorage.setItem('Session', user)
  }

  const deleteExpense = (title, cat) => {
    let index = expenses.findIndex(e => e.expTitle == title && e.expCategory == cat)
    let newExp = expenses.filter((e, ind) => index != ind)
    setExpenses(newExp);
    updateUser(newExp);
  }



  useEffect(() => {
    setExpenses(data.expenses);
  }, []);

  const calc = () => {
    let sum = 0
    let max = 0
    for (let e of expenses) {
      let amt = Number(e.expAmount)
      sum += amt
      if (amt > max) {
        max = amt
      }
    }
    setTotalAmount(sum)
    setHighest(max)
  }




  return (
    <View>
      <View style={{
        height: 170,
        backgroundColor: '#1e5371',
        flexDirection: 'row',
        paddingLeft: 30,
        paddingTop: 10,
        justifyContent: 'space-between',
        alignItems: 'center'
      }}>
        <Text style={{
          fontSize: 25, fontWeight: 'bold', color: 'white',
        }}>
          Hi, {data.username}
        </Text>
        <Pressable
          onPress={async () => {
            await AsyncStorage.removeItem('Session');
            navigation.replace('LoginSignUp');
          }}
          style={{
            backgroundColor: '#f2f4f7',
            borderRadius: 20,
            height: 40,
            width: 80,
            margin: 15
          }}>
          <Text style={{
            alignSelf: 'center',
            color: '#5a5a5a',
            fontSize: 16,
            marginTop: 8,
            fontWeight: 'bold'
          }}>Logout</Text>
        </Pressable>
      </View>
      <View style={
        {
          height: 220, width: 330,
          backgroundColor: 'white',
          alignSelf: 'center',
          borderRadius: 20,
          position: 'absolute',
          top: 130,
          padding: 20
        }
      }>
        <Text style={{
          fontWeight: 'bold',
          fontSize: 18,
          color: '#8f8f8f'
        }}>
          Total Expense
        </Text>
        <Text style={{
          fontWeight: 'bold',
          fontSize: 50,
        }}>
          Rs.
          {expenses.length > 0 ? totalAmount : 0}
        </Text>

        <View style={{ flexDirection: 'row', height: 90, gap: 10 }}>
          <View style={{
            height: 90, width: 140, backgroundColor: '#e6e5e5',
            borderRadius: 20, padding: 10
          }}>
            <Text style={{
              fontWeight: 'bold',
              fontSize: 18,
              color: '#8f8f8f'
            }}>
              No of{'\n'}Expenses
            </Text>
            <Text style={{
              fontWeight: 'bold',
              fontSize: 18,
            }}>
              {expenses.length}
            </Text>

          </View>
          <View style={{
            height: 90, width: 140, backgroundColor: '#e6e5e5',
            borderRadius: 20, padding: 10
          }}>
            <Text style={{
              fontWeight: 'bold',
              fontSize: 18,
              color: '#8f8f8f'
            }}>
              Highest Expense
            </Text>
            <Text style={{
              fontWeight: 'bold',
              fontSize: 18,
            }}>
              {expenses.length > 0 ? highest : 'None yet.'}
            </Text>
          </View>
        </View>
      </View>
      <View style={{ height: 350, margin: 18, marginTop: 180, }}>
        <Text style={{
          fontSize: 25, fontWeight: 'bold',
        }}>
          Your Expenses
        </Text>
        {
          expenses.length > 0 ?
            <FlatList data={expenses} renderItem={displayExpense} />
            :
            <View style={{
              marginTop: 10,
              borderRadius: 20,
              borderWidth: 2,
              borderColor: 'gray',
              borderStyle: 'dashed',
              height: 90,
              padding: 10
            }}>
              <Text style={{
                fontWeight: 'bold',
                fontSize: 18,
                color: '#8f8f8f',
                textAlign: 'center',
                marginTop: 10
              }}>
                No expenses yet. Tap Add Expense to log your first one.
              </Text>
            </View>
        }
      </View>
      <Pressable onPress={() => { setAddModal(true) }}
        style={
          {
            backgroundColor: '#1e5371',
            borderRadius: 50,
            height: 50,
            width: 150,
            alignSelf: 'center'
          }}>
        <Text style={
          {
            fontSize: 18, color: 'white',
            textAlign: 'center', marginTop: 12,
            fontWeight: 'bold'
          }}>+ Add Expense</Text>
      </Pressable>

      <Modal visible={addModal}
        transparent={true}
      >
        <View style={
          {
            padding: 20, marginTop: 120,
            borderTopLeftRadius: 25,
            borderTopRightRadius: 25,
            backgroundColor: 'white', height: '100%'
          }}>
          <Text style={{
            fontSize: 25, fontWeight: 'bold', textAlign: 'center'
          }}>
            Add Expense
          </Text>

          <Text style={ss.label}>
            Title
          </Text>
          <TextInput
            style={ss.inputStyle}
            value={expTitle}
            onChangeText={setTitle}
            placeholder='e.g. Grocery'
            placeholderTextColor='gray'
          />

          <Text style={ss.label}>
            Amount (Rs)
          </Text>
          <TextInput
            style={ss.inputStyle}
            value={expAmount}
            keyboardType='numeric'
            onChangeText={setAmount}
            placeholder='0'
            placeholderTextColor='gray'
          />

          <Text style={ss.label}>
            Category
          </Text>

          <Dropdown
            style={ss.inputStyle}
            data={categories}
            labelField='label'
            valueField='value'
            onChange={item => setCategory(item.value)}
            placeholder='Select Category'
            value={expCategory}
          />
          <Text style={ss.label}>
            Payment Method
          </Text>
          <View style={{ flexDirection: 'row', gap: 5 }}>
            <Pressable
              style={{
                borderWidth: 2, borderColor: '#b3b3b3', borderRadius: 20,
                backgroundColor: payMethod == 'Cash' ? '#1e5371' : 'white',
              }}
              onPress={() => {
                setMethod('Cash')
              }}>
              <View
                style={{
                  height: 40, width: 80,
                  justifyContent: 'center', alignItems: 'center'
                }}>
                <Text style={{ color: payMethod == 'Cash' ? 'white' : '#1e5371' }}>Cash</Text>
              </View>
            </Pressable>
            <Pressable
              style={{
                borderWidth: 2, borderColor: '#b3b3b3', borderRadius: 20,
                backgroundColor: payMethod == 'Card' ? '#1e5371' : 'white',
              }}
              onPress={() => {
                setMethod('Card')
              }}>
              <View
                style={{
                  height: 40, width: 80,
                  justifyContent: 'center', alignItems: 'center'
                }}>
                <Text style={{ color: payMethod == 'Card' ? 'white' : '#1e5371' }}>Card</Text>
              </View>
            </Pressable>
            <Pressable
              style={{
                borderWidth: 2, borderColor: '#b3b3b3', borderRadius: 20,
                backgroundColor: payMethod == 'Online' ? '#1e5371' : 'white',
              }}
              onPress={() => {
                setMethod('Online')
              }}>
              <View
                style={{
                  height: 40, width: 80,
                  justifyContent: 'center', alignItems: 'center'
                }}>
                <Text style={{ color: payMethod == 'Online' ? 'white' : '#1e5371' }}>Online</Text>
              </View>
            </Pressable>
          </View>

          <Text style={ss.label}>
            Description (optional)
          </Text>
          <TextInput
            style={ss.inputStyle}
            value={description}
            onChangeText={setDescription}
            placeholder='Notes'
            placeholderTextColor='gray'
          />

          <Text style={ss.label}>
            Date (YYYY-MM-DD)
          </Text>
          <TextInput
            style={ss.inputStyle}
            value={date}
            onChangeText={setDate}
            placeholder='YYYY-MM-DD'
            placeholderTextColor='gray'
          />

          <Text
            style={{ margin: 5, fontSize: 16, color: '#ce2121' }}>
            {remarks}
          </Text>
          <View style={{
            flexDirection: 'row', gap: 15, marginTop: 15,
            justifyContent: 'center', alignItems: 'center'
          }}>
            {
              isEditing ?
                <Pressable onPress={() => {
                  setEditing(false)
                  setAddModal(false)
                  editExpense(copiedTitle,copiedCat)
                }}
                  style={
                    {
                      backgroundColor: '#1e5371',
                      borderRadius: 50,
                      height: 50,
                      width: '45%',
                    }}>
                  <Text style={
                    {
                      fontSize: 20, color: 'white',
                      textAlign: 'center', marginTop: 9,
                      fontWeight: 'bold'
                    }}>Edit</Text>
                </Pressable>
                :
                <Pressable onPress={() => {
                  addExpense()
                }}
                  style={
                    {
                      backgroundColor: '#1e5371',
                      borderRadius: 50,
                      height: 50,
                      width: '45%',
                    }}>
                  <Text style={
                    {
                      fontSize: 20, color: 'white',
                      textAlign: 'center', marginTop: 9,
                      fontWeight: 'bold'
                    }}>Save</Text>
                </Pressable>}

            <Pressable
              onPress={() => {
                setAddModal(false)
                clearFields()
                setEditing(false)
              }}
              style={{
                borderWidth: 2,
                borderRadius: 50,
                height: 50,
                width: '45%',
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
    color: 'black',
    fontSize: 15
  }

})
