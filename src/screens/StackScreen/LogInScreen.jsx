import { Formik } from 'formik'
import React, { useState } from 'react'
import { StyleSheet, Text, TextInput, TouchableOpacity, View } from 'react-native'
import * as Yup from 'yup'
import { Alert } from 'react-native';



const LoginSchema = Yup.object().shape({
  email: Yup.string()
    .required('Email is required')
    .email('Enter a valid email'),

  password: Yup.string()
    .required('Password is required')
    .min(6, 'Password must be at least 6 characters')
});




const LogInScreen = ({navigation}) => {

  const [showPassword, setShowPassword] = useState(false);

  const handleLogIn = (values) => {
    console.log(values);
    Alert.alert('Success', 'Login Successful');
    navigation.replace('Tabs')
  };




  return (
    <View style={styles.container}>
      <Text style={styles.title}>
        Welcome Back 👋
      </Text>

      <Text style={styles.subtitle}>
        LogIn to continue your learning journey
      </Text>

      <Formik
        initialValues={{ email: '', password: '' }}
        validationSchema={LoginSchema}
        onSubmit={handleLogIn}
      >

        {
          (
            {
              handleChange,
              handleBlur,
              handleSubmit,
              values,
              touched,
              errors
            }
          ) => (
            <>
              {/* email */}
              <TextInput
                placeholder='Enter a Email'
                keyboardType='email-address'
                value={values.email}
                onChangeText={handleChange('email')}
                onBlur={handleBlur('email')}
                autoCapitalize='none'
                style={styles.input}
              />
              {touched.email && errors.email && (<Text style={styles.error}> {errors.email} </Text>)}


              {/* password */}
              <View style={styles.passwordContainer}>
                <TextInput
                  placeholder='Enter a password'
                  secureTextEntry={!showPassword}
                  value={values.password}
                  onChangeText={handleChange('password')}
                  onBlur={handleBlur('password')}
                  style={styles.passwordInput}
                />

                <TouchableOpacity onPress={() => { setShowPassword(!showPassword) }}>
                  <Text style={styles.showText}>
                    {showPassword ? 'Hide' : 'Show'}
                  </Text>
                </TouchableOpacity>
              </View>

              {touched.password && errors.password && (<Text style={styles.error}> {errors.password} </Text>)}



              {/* LogIn Button */}
              <TouchableOpacity onPress={handleSubmit} style={styles.LogInBtn}>
                <Text style={styles.LogInText}>
                  LogIn
                </Text>
              </TouchableOpacity>


              {/* SignUp */}
              <Text style={styles.footerText}>
                Don't have an account? Sign Up
              </Text>
            </>
          )
        }

      </Formik>
    </View>
  );
};

export default LogInScreen;



const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#FFFFFF',
    paddingHorizontal: 25,
    justifyContent: 'center'
  },

  title: {
    fontSize: 32,
    fontWeight: 'bold',
    color: '#111827'
  },

  subtitle: {
    fontSize: 16,
    color: '#6B7280',
    marginTop: 8,
    marginBottom: 35
  },

  input: {
    borderWidth: 1,
    borderColor: '#D1D5DB',
    borderRadius: 12,
    paddingHorizontal: 15,
    height: 55,
    marginBottom: 8
  },

  passwordContainer: {
    borderWidth: 1,
    borderColor: '#D1D5DB',
    borderRadius: 12,
    height: 55,
    paddingHorizontal: 15,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginTop: 10,
  },

  passwordInput: {
    flex: 1
  },

  showText: {
    color: '#4F46E5',
    fontWeight: '600'
  },

  error: {
    color: 'red',
    marginBottom: 10,
    marginLeft: 5
  },

  LogInBtn: {
    backgroundColor: '#4F46E5',
    height: 55,
    borderRadius: 12,
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: 25,
  },

  LogInText: {
    color: '#FFFFFF',
    fontSize: 18,
    fontWeight: 'bold',
  },

  footerText: {
    textAlign: 'center',
    marginTop: 20,
    color: '#6B7280'
  }
})