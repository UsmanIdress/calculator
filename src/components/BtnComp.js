//import liraries
import React, { Component } from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { colors } from '../utils/color';
import { widthPercentageToDP as wp, heightPercentageToDP as hp } from 'react-native-responsive-screen';
import { RFValue } from 'react-native-responsive-fontsize';


// create a component
const BtnComp = ({
    title = "",
    type = '',
    onPress = () => {},
    btnStyle

}) => {
    return (
        <TouchableOpacity 
        onPress={onPress}
        style={[styles.container,
        {
            backgroundColor:
                type === 'top' ? "#353556" :
                    type === 'right' ? "#9090ee" :
                        colors.btnLight
        },btnStyle]}>
            <Text style={{ fontSize:RFValue(25), textAlign: 'center', color: type ==='number' ? colors.black : colors.white }}>{title}</Text>
        </TouchableOpacity>
    );
};

// define your styles
const styles = StyleSheet.create({
    container: {
        height: hp('8%'),
        width: wp('18%'),
        borderRadius: hp('2%'),
        backgroundColor: colors.btnDark,
        alignItems: "center",
        justifyContent: "center",
        elevation:8
    },
});

//make this component available to the app
export default BtnComp;
