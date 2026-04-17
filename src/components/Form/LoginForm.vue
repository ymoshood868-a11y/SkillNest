<template>
    <div style="background-color: #f9fafb; padding: 48px 32px; border-radius: 8px;">
        <h2 style="font-size: 24px; font-weight: bold; color: #111827; margin-bottom: 32px;">Welcome Back</h2>

        <form @submit.prevent="handleLogin" style="display: flex; flex-direction: column; gap: 20px;">
            <!-- Email Input -->
            <div>
                <label
                    style="display: block; font-size: 14px; font-weight: 500; color: #111827; margin-bottom: 8px;">Email
                    Address</label>
                <input v-model="form.email" type="email" placeholder="Enter your email" required
                    style="width: 100%; padding: 10px 16px; border: 1px solid; border-radius: 6px; font-size: 14px; box-sizing: border-box; transition: all 0.3s;"
                    :style="{ borderColor: errors.email ? '#ef4444' : '#d1d5db' }"
                    @focus="$event.target.style.backgroundColor = '#ffffff'"
                    @blur="$event.target.style.backgroundColor = '#f9fafb'" />
                <p v-if="errors.email" style="color: #ef4444; font-size: 12px; margin-top: 4px;">{{ errors.email }}</p>
            </div>

            <!-- Password Input -->
            <div>
                <label
                    style="display: block; font-size: 14px; font-weight: 500; color: #111827; margin-bottom: 8px;">Password</label>
                <div style="position: relative; display: flex; align-items: center;">
                    <input v-model="form.password" :type="showPassword ? 'text' : 'password'"
                        placeholder="Enter your password" autocomplete="current-password" required
                        style="width: 100%; padding: 10px 16px; padding-right: 50px; border: 1px solid; border-radius: 6px; font-size: 14px; box-sizing: border-box; transition: all 0.3s;"
                        :style="{ borderColor: errors.password ? '#ef4444' : '#d1d5db' }"
                        @focus="$event.target.style.backgroundColor = '#ffffff'"
                        @blur="$event.target.style.backgroundColor = '#f9fafb'" />
                    <button type="button" @click.prevent="togglePasswordVisibility"
                        style="position: absolute; right: 8px; background: none; border: none; cursor: pointer; font-size: 24px; color: #6b7280; padding: 8px 12px; display: flex; align-items: center; justify-content: center; z-index: 10; transition: all 0.2s; user-select: none;"
                        @mouseover="$event.target.style.color = '#111827'"
                        @mouseout="$event.target.style.color = '#6b7280'">
                        {{ showPassword ? '🙈' : '👁️' }}
                    </button>
                </div>
                <p v-if="errors.password" style="color: #ef4444; font-size: 12px; margin-top: 4px;">{{ errors.password
                    }}</p>
            </div>

            <!-- Remember Me & Forgot Password -->
            <div style="display: flex; justify-content: space-between; align-items: center;">
                <label
                    style="display: flex; align-items: center; gap: 8px; cursor: pointer; font-size: 14px; color: #6b7280;">
                    <input v-model="form.rememberMe" type="checkbox"
                        style="width: 18px; height: 18px; cursor: pointer; accent-color: #f97316;" />
                    Remember me
                </label>
                <a href="#" style="font-size: 14px; color: #f97316; text-decoration: none; font-weight: 500;">Forgot
                    Password?</a>
            </div>

            <!-- Login Button with Spinner -->
            <button type="submit" :disabled="isLoading"
                style="background-color: #f97316; color: white; padding: 12px 24px; border: none; border-radius: 6px; font-size: 16px; font-weight: 600; cursor: pointer; margin-top: 12px; display: flex; align-items: center; justify-content: center; gap: 8px; transition: all 0.3s; width: 100%;"
                :style="{ opacity: isLoading ? 0.7 : 1, cursor: isLoading ? 'not-allowed' : 'pointer' }">
                <span v-if="isLoading"
                    style="display: inline-block; width: 16px; height: 16px; border: 3px solid rgba(255, 255, 255, 0.3); border-top: 3px solid white; border-radius: 50%; animation: spin 0.8s linear infinite;"></span>
                {{ isLoading ? 'Logging In...' : 'Login' }}
            </button>
        </form>

        <!-- Sign Up Link -->
        <p style="text-align: center; font-size: 14px; color: #6b7280; margin-top: 24px;">
            Don't have an account?
            <router-link to="/signup" style="color: #f97316; text-decoration: none; font-weight: 600;">Sign
                Up</router-link>
        </p>
    </div>
</template>

<script setup>
import { ref } from 'vue'
import { useRouter } from 'vue-router'
import Swal from 'sweetalert2'

const router = useRouter()

const isLoading = ref(false)
const showPassword = ref(false)
const form = ref({
    email: '',
    password: '',
    rememberMe: false
})

const errors = ref({
    email: '',
    password: ''
})

// Email validation regex
const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

// Get users from local storage
const getStoredUsers = () => {
    const users = localStorage.getItem('studbridge_users')
    return users ? JSON.parse(users) : []
}

// Find user by email
const findUserByEmail = (email) => {
    const users = getStoredUsers()
    return users.find(user => user.email === email)
}

const togglePasswordVisibility = () => {
    showPassword.value = !showPassword.value
}

const validateForm = () => {
    errors.value = {
        email: '',
        password: ''
    }

    let isValid = true

    // Validate email
    if (!form.value.email.trim()) {
        errors.value.email = 'Email is required'
        isValid = false
    } else if (!emailRegex.test(form.value.email)) {
        errors.value.email = 'Please enter a valid email address'
        isValid = false
    }

    // Validate password
    if (!form.value.password) {
        errors.value.password = 'Password is required'
        isValid = false
    } else if (form.value.password.length < 6) {
        errors.value.password = 'Password must be at least 6 characters'
        isValid = false
    }

    return isValid
}

const handleLogin = async () => {
    if (!validateForm()) {
        return
    }

    isLoading.value = true

    try {
        // Simulate API call delay
        await new Promise(resolve => setTimeout(resolve, 2000))

        // Debug: Check all stored users
        const allUsers = getStoredUsers()
        console.log('📋 All stored users:', allUsers)
        console.log('🔍 Looking for email:', form.value.email)

        // Check if user exists in local storage
        const user = findUserByEmail(form.value.email)
        console.log('👤 User found:', user)

        if (!user) {
            Swal.fire({
                icon: 'warning',
                title: 'Account Not Found',
                text: 'No account found with this email. Please sign up first.',
                confirmButtonColor: '#f97316'
            })
            isLoading.value = false
            return
        }

        // Check if password matches
        if (user.password !== form.value.password) {
            Swal.fire({
                icon: 'error',
                title: 'Invalid Password',
                text: 'The password you entered is incorrect.',
                confirmButtonColor: '#f97316'
            })
            isLoading.value = false
            return
        }

        // Save login session
        localStorage.setItem('studbridge_currentUser', JSON.stringify({
            id: user.id,
            fullName: user.fullName,
            email: user.email,
            loginTime: new Date().toISOString()
        }))

        // Show success message with checkmark
        await Swal.fire({
            icon: 'success',
            title: '✓ Welcome Back!',
            html: `<p style="font-size: 16px; color: #111827;">Hello, <strong>${user.fullName}</strong>!</p><p style="font-size: 14px; color: #6b7280; margin-top: 8px;">You have successfully logged in.</p>`,
            showConfirmButton: true,
            confirmButtonColor: '#f97316',
            confirmButtonText: 'Continue',
            allowOutsideClick: false,
            customClass: {
                container: 'swal-container',
                popup: 'swal-popup'
            }
        })

        // Show password save dialog (Gmail-style)
        const savePasswordResult = await Swal.fire({
            title: 'Save password?',
            text: form.value.rememberMe ? 'Your browser can save your password for next time.' : 'Would you like to save your password for next time?',
            icon: 'question',
            showConfirmButton: true,
            showCancelButton: true,
            confirmButtonColor: '#f97316',
            confirmButtonText: '💾 Save Password',
            cancelButtonText: 'Not Now',
            allowOutsideClick: false
        })

        if (savePasswordResult.isConfirmed) {
            // Save password to sessionStorage as a reminder (NOT recommended for real apps)
            sessionStorage.setItem('studbridge_passwordSaved', 'true')
            console.log('✅ Password save preference noted')
        }

        // Reset form
        form.value = {
            email: '',
            password: '',
            rememberMe: false
        }

        router.push('/')
    } catch (error) {
        console.error('Login error:', error)
        Swal.fire({
            icon: 'error',
            title: 'Login Failed',
            text: 'An error occurred. Please try again.',
            confirmButtonColor: '#f97316'
        })
    } finally {
        isLoading.value = false
    }
}
</script>

<style scoped>
@keyframes spin {
    to {
        transform: rotate(360deg);
    }
}
</style>
