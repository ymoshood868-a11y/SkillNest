<template>
    <div>
        <h2 style="font-size: 28px; font-weight: bold; text-align: center; color: #111827; margin-bottom: 8px;">Sign Up
        </h2>
        <p style="text-align: center; color: #6b7280; font-size: 14px; margin-bottom: 24px;">Create an account to unlock
            exclusive features.</p>

        <form @submit.prevent="handleSignUp" style="display: flex; flex-direction: column; gap: 16px;">
            <!-- Full Name -->
            <div>
                <label
                    style="display: block; font-size: 14px; font-weight: 500; color: #374151; margin-bottom: 8px;">Full
                    Name</label>
                <input v-model="form.fullName" type="text" placeholder="Enter your Name"
                    style="width: 100%; padding: 10px 16px; border: 1px solid; border-radius: 6px; font-size: 14px; box-sizing: border-box; background-color: #f9fafb; transition: all 0.3s;"
                    :style="{ borderColor: errors.fullName ? '#ef4444' : '#d1d5db' }"
                    @focus="$event.target.style.backgroundColor = 'white'"
                    @blur="$event.target.style.backgroundColor = '#f9fafb'" required />
                <p v-if="errors.fullName" style="color: #ef4444; font-size: 12px; margin-top: 4px;">{{ errors.fullName
                    }}</p>
            </div>

            <!-- Email -->
            <div>
                <label
                    style="display: block; font-size: 14px; font-weight: 500; color: #374151; margin-bottom: 8px;">Email</label>
                <input v-model="form.email" type="email" placeholder="Enter your Email"
                    style="width: 100%; padding: 10px 16px; border: 1px solid; border-radius: 6px; font-size: 14px; box-sizing: border-box; background-color: #f9fafb; transition: all 0.3s;"
                    :style="{ borderColor: errors.email ? '#ef4444' : '#d1d5db' }"
                    @focus="$event.target.style.backgroundColor = 'white'"
                    @blur="$event.target.style.backgroundColor = '#f9fafb'" required />
                <p v-if="errors.email" style="color: #ef4444; font-size: 12px; margin-top: 4px;">{{ errors.email }}</p>
            </div>

            <!-- Password -->
            <div>
                <label
                    style="display: block; font-size: 14px; font-weight: 500; color: #374151; margin-bottom: 8px;">Password</label>
                <div style="position: relative; display: flex; align-items: center;">
                    <input v-model="form.password" :type="showPassword ? 'text' : 'password'"
                        placeholder="Enter your Password (min 6 characters)" autocomplete="new-password"
                        style="width: 100%; padding: 10px 16px; padding-right: 50px; border: 1px solid; border-radius: 6px; font-size: 14px; box-sizing: border-box; background-color: #f9fafb; transition: all 0.3s; color: #111827;"
                        :style="{ borderColor: errors.password ? '#ef4444' : '#d1d5db' }"
                        @focus="$event.target.style.backgroundColor = 'white'"
                        @blur="$event.target.style.backgroundColor = '#f9fafb'" required />
                    <button type="button" @click.prevent="togglePasswordVisibility"
                        style="position: absolute; right: 8px; background: none; border: none; cursor: pointer; font-size: 24px; color: #6b7280; padding: 8px 12px; display: flex; align-items: center; justify-content: center; z-index: 10; transition: all 0.2s; user-select: none;"
                        @mouseover="$event.target.style.color = '#111827'"
                        @mouseout="$event.target.style.color = '#6b7280'">
                        {{ showPassword ? '🙈' : '👁️' }}
                    </button>
                </div>
                <!-- Password Strength Indicator -->
                <div v-if="form.password" style="margin-top: 8px; display: flex; gap: 4px; align-items: center;">
                    <div style="flex: 1; display: flex; gap: 3px;">
                        <div
                            :style="{ height: '4px', flex: 1, backgroundColor: passwordStrength.color, borderRadius: '2px' }">
                        </div>
                        <div
                            :style="{ height: '4px', flex: 1, backgroundColor: passwordStrength.level > 1 ? passwordStrength.color : '#e5e7eb', borderRadius: '2px' }">
                        </div>
                        <div
                            :style="{ height: '4px', flex: 1, backgroundColor: passwordStrength.level > 2 ? passwordStrength.color : '#e5e7eb', borderRadius: '2px' }">
                        </div>
                    </div>
                    <span :style="{ fontSize: '12px', fontWeight: 600, color: passwordStrength.color }">{{
                        passwordStrength.label }}</span>
                </div>
                <p v-if="errors.password" style="color: #ef4444; font-size: 12px; margin-top: 4px;">{{ errors.password
                }}</p>
            </div>

            <!-- Terms & Privacy -->
            <div style="display: flex; align-items: center; gap: 8px;">
                <input v-model="form.agreeToTerms" type="checkbox" id="terms"
                    style="width: 16px; height: 16px; cursor: pointer; accent-color: #f97316;" />
                <label for="terms" style="font-size: 14px; color: #6b7280; cursor: pointer;">
                    I agree with
                    <a href="#" style="color: #2563eb; text-decoration: none;">Terms of Use</a>
                    and
                    <a href="#" style="color: #2563eb; text-decoration: none;">Privacy Policy</a>
                </label>
            </div>
            <p v-if="errors.agreeToTerms" style="color: #ef4444; font-size: 12px; margin-top: -8px;">{{
                errors.agreeToTerms }}</p>

            <!-- Sign Up Button with Spinner -->
            <button type="submit" :disabled="isLoading"
                style="width: 100%; background-color: #f97316; color: white; padding: 12px; border-radius: 6px; font-weight: 600; border: none; cursor: pointer; font-size: 14px; display: flex; align-items: center; justify-content: center; gap: 8px; transition: all 0.3s;"
                :style="{ opacity: isLoading ? 0.7 : 1, cursor: isLoading ? 'not-allowed' : 'pointer' }">
                <span v-if="isLoading"
                    style="display: inline-block; width: 16px; height: 16px; border: 3px solid rgba(255, 255, 255, 0.3); border-top: 3px solid white; border-radius: 50%; animation: spin 0.8s linear infinite;"></span>
                {{ isLoading ? 'Signing Up...' : 'Sign Up' }}
            </button>
        </form>

        <!-- Divider -->
        <div style="position: relative; margin: 16px 0;">
            <div style="position: absolute; top: 50%; left: 0; right: 0; border-top: 1px solid #d1d5db;"></div>
            <div style="position: relative; display: flex; justify-content: center;">
                <span style="padding: 0 8px; background-color: white; color: #9ca3af; font-size: 12px;">Or</span>
            </div>
        </div>

        <!-- Google Sign Up -->
        <button type="button"
            style="width: 100%; display: flex; align-items: center; justify-content: center; gap: 16px; border: 1px solid #e5e7eb; padding: 16px; border-radius: 8px; font-weight: 500; font-size: 16px; background-color: white; cursor: pointer;">
            <svg class="w-12 h-12" viewBox="0 0 24 24" style="width: 48px; height: 48px;">
                <path fill="#4285F4"
                    d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" />
                <path fill="#34A853"
                    d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" />
                <path fill="#FBBC05"
                    d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" />
                <path fill="#EA4335"
                    d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" />
            </svg>
            <span>Sign up with Google</span>
        </button>

        <!-- Login Link -->
        <p style="text-align: center; font-size: 14px; color: #6b7280; margin-top: 12px;">
            Already have an account?
            <router-link to="/login" style="color: #2563eb; font-weight: 600; text-decoration: none;">Login
                →</router-link>
        </p>
    </div>
</template>

<script setup>
import { ref, computed } from 'vue'
import { useRouter } from 'vue-router'
import Swal from 'sweetalert2'

const router = useRouter()
const showPassword = ref(false)
const isLoading = ref(false)
const form = ref({
    fullName: '',
    email: '',
    password: '',
    agreeToTerms: false
})

const errors = ref({
    fullName: '',
    email: '',
    password: '',
    agreeToTerms: ''
})

// Email validation regex
const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

// Password strength calculator
const passwordStrength = computed(() => {
    const password = form.value.password
    let strength = 0
    let label = 'Weak'
    let color = '#ef4444'

    if (password.length >= 6) strength++
    if (password.length >= 12) strength++
    if (/[A-Z]/.test(password)) strength++
    if (/[0-9]/.test(password)) strength++
    if (/[!@#$%^&*]/.test(password)) strength++

    if (strength >= 4) {
        label = 'Strong'
        color = '#22c55e'
    } else if (strength >= 2) {
        label = 'Medium'
        color = '#f59e0b'
    }

    return { level: Math.min(strength, 3), label, color }
})

// Get users from local storage
const getStoredUsers = () => {
    const users = localStorage.getItem('studbridge_users')
    return users ? JSON.parse(users) : []
}

// Check if email already exists
const emailExists = (email) => {
    const users = getStoredUsers()
    return users.some(user => user.email === email)
}

// Save user to local storage
const saveUserToStorage = (userData) => {
    const users = getStoredUsers()
    users.push({
        id: Date.now(),
        ...userData,
        createdAt: new Date().toISOString()
    })
    localStorage.setItem('studbridge_users', JSON.stringify(users))
}

const togglePasswordVisibility = () => {
    showPassword.value = !showPassword.value
}

const validateForm = () => {
    errors.value = {
        fullName: '',
        email: '',
        password: '',
        agreeToTerms: ''
    }

    let isValid = true

    // Validate full name
    if (!form.value.fullName.trim()) {
        errors.value.fullName = 'Full name is required'
        isValid = false
    } else if (form.value.fullName.trim().length < 2) {
        errors.value.fullName = 'Full name must be at least 2 characters'
        isValid = false
    }

    // Validate email
    if (!form.value.email.trim()) {
        errors.value.email = 'Email is required'
        isValid = false
    } else if (!emailRegex.test(form.value.email)) {
        errors.value.email = 'Please enter a valid email address'
        isValid = false
    } else if (emailExists(form.value.email)) {
        errors.value.email = 'This email is already registered'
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

    // Validate terms
    if (!form.value.agreeToTerms) {
        errors.value.agreeToTerms = 'You must agree to the terms'
        isValid = false
    }

    return isValid
}

const handleSignUp = async () => {
    if (!validateForm()) {
        return
    }

    isLoading.value = true

    try {
        // Simulate API call delay
        await new Promise(resolve => setTimeout(resolve, 2000))

        // Save user to local storage
        const userData = {
            fullName: form.value.fullName,
            email: form.value.email,
            password: form.value.password // Note: In production, never store plain passwords
        }

        saveUserToStorage(userData)

        // Debug: Verify data was saved
        const savedUsers = getStoredUsers()
        console.log('✅ Users saved to localStorage:', savedUsers)
        console.log('✅ Total users stored:', savedUsers.length)

        // Show success message with checkmark
        await Swal.fire({
            icon: 'success',
            title: '✓ Account Created Successfully!',
            html: `<p style="font-size: 16px; color: #111827;">Welcome, <strong>${form.value.fullName}</strong>!</p><p style="font-size: 14px; color: #6b7280; margin-top: 8px;">Your account has been created with:</p><p style="font-size: 13px; color: #374151; margin-top: 4px;">📧 ${form.value.email}</p>`,
            showConfirmButton: true,
            confirmButtonColor: '#f97316',
            confirmButtonText: 'Get Started',
            allowOutsideClick: false,
            customClass: {
                container: 'swal-container',
                popup: 'swal-popup'
            }
        })

        // Reset form
        form.value = {
            fullName: '',
            email: '',
            password: '',
            agreeToTerms: false
        }

        router.push('/')
    } catch (error) {
        console.error('Sign up error:', error)
        Swal.fire({
            icon: 'error',
            title: 'Sign Up Failed',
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
