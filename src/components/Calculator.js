//import liraries
import React, { Component, useState } from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { colors } from '../utils/color';
import BtnComp from './BtnComp';
import { widthPercentageToDP as wp, heightPercentageToDP as hp } from 'react-native-responsive-screen';
import { RFValue } from 'react-native-responsive-fontsize';


// create a component
const Calculator = () => {
    const [firstValue, setfirstValue] = useState('')
    const [displayValue, setdisplayValue] = useState("0")
    const [operator, setOperator] = useState('')

    const handleInputNum = (num) => {

        if (displayValue == "0") {
            setdisplayValue(num)
        }
        else {
            setdisplayValue(displayValue + num)
        }

    }
    const handleOperatorValue = (operator) => {
        setOperator(operator)
        setfirstValue(displayValue)
        setdisplayValue('0')
    }
    const handleCalculation = () => {
        const num1 = parseFloat(firstValue)
        const num2 = parseFloat(displayValue)

        if (operator === '+') {
            setdisplayValue((num1 + num2).toString())
        } else if (operator === '-') {
            setdisplayValue((num1 - num2).toString())
        } else if (operator === '÷') {
            setdisplayValue((num1 / num2).toString())
        } else if (operator === '*') {
            setdisplayValue((num1 * num2).toString())
        } else if (operator === '%') {
            setdisplayValue((num1 % num2).toString())
        }
        setOperator('')
        setfirstValue('')
    }
    const handleClear = () => {
        setdisplayValue('0')
        setOperator('')
        setfirstValue('')
    }
    const handleDelete = () => {
        if (displayValue.length == 1) {
            setdisplayValue('0')
        } else {
            setdisplayValue(displayValue.slice(0, -1))
        }

    }
    return (
        <View style={styles.container}>
            <View style={styles.display}>
                <Text style={styles.numStyle1}>{firstValue + operator}</Text>
                <Text style={styles.numStyle}>{displayValue}</Text>
            </View>
            
            <View style={styles.keyboard}>
                
                <BtnComp title='C' type='top' onPress={handleClear} btnStyle={{ backgroundColor: '#ee9090' }} />
                <BtnComp title='⌫' type='top' onPress={handleDelete} />
                <BtnComp title='%' type='top' onPress={() => handleOperatorValue("%")} />
                <BtnComp title='÷' type='right' onPress={() => handleOperatorValue("÷")} />
                <BtnComp title='7' type='number' onPress={() => handleInputNum("7")} />
                <BtnComp title='8' type='number' onPress={() => handleInputNum("8")} />
                <BtnComp title='9' type='number' onPress={() => handleInputNum("9")} />
                <BtnComp title='X' type='right' onPress={() => handleOperatorValue("*")} />
                <BtnComp title='4' type='number' onPress={() => handleInputNum("4")} />
                <BtnComp title='5' type='number' onPress={() => handleInputNum("5")} />
                <BtnComp title='6' type='number' onPress={() => handleInputNum("6")} />
                <BtnComp title='-' type='right' onPress={() => handleOperatorValue("-")} />
                <BtnComp title='1' type='number' onPress={() => handleInputNum("1")} />
                <BtnComp title='2' type='number' onPress={() => handleInputNum("2")} />
                <BtnComp title='3' type='number' onPress={() => handleInputNum("3")} />
                <BtnComp title='+' type='right' onPress={() => handleOperatorValue("+")} />
                <BtnComp title='0' type='number' onPress={() => handleInputNum("0")} />
                <BtnComp title='00' type='number' onPress={() => handleInputNum("00")} />
                <BtnComp title='.' type='number' onPress={() => handleInputNum(".")} />
                <BtnComp title='=' type='right' onPress={handleCalculation} btnStyle={{ backgroundColor: '#90eebf' }} />
            </View>
        </View>
    );
};

// define your styles
const styles = StyleSheet.create({
    container: {
        flex: 1,
    },
    display: {
        flex: 1,
        backgroundColor: '#ddd',
        justifyContent: "flex-end",
        alignItems: "flex-end"
    },
    keyboard: {
        flex: 2,
        backgroundColor: colors.light,
        alignItems: "center",
        flexDirection: "row",
        flexWrap: 'wrap',
        gap: hp('3%'),
        justifyContent: 'space-between',
        padding:hp('1.5%')

    },
    numStyle: {
        fontSize: RFValue(35),
        fontWeight: '500',
        padding:hp("1.5%")
    },
    numStyle1: {
        fontSize: RFValue(35),
        padding:hp("1.5%")
    },
    numStyle2: {
        fontSize:  RFValue(35),
        padding:hp("1.5%"),
        alignItems: 'center',
        justifyContent: 'center',
        alignSelf: "center",
        fontWeight: "bold"
    }
});

//make this component available to the app
export default Calculator;
