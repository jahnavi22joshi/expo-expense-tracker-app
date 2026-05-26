import React from 'react';
import { View, Text, TouchableOpacity } from 'react-native';

export const toastConfig = {
  success: ({ text1, text2, props }: any) => (
    <View
      style={{
        backgroundColor: '#1E293B',
        padding: 14,
        borderRadius: 12,
        width: '90%',
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
      }}
    >
      {/* Text */}
      <View style={{ flex: 1 }}>
        <Text style={{ color: 'white', fontWeight: 'bold' }}>
          {text1}
        </Text>
        <Text style={{ color: '#CBD5E1', marginTop: 2 }}>
          {text2}
        </Text>
      </View>

      {/* Undo Button */}
      {props?.onUndo && (
        <TouchableOpacity onPress={props.onUndo}>
          <Text
            style={{
              color: '#38BDF8',
              fontWeight: 'bold',
              marginLeft: 10,
            }}
          >
            UNDO
          </Text>
        </TouchableOpacity>
      )}
    </View>
  ),
};