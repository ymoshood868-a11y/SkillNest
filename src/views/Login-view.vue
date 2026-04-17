<template>
    <div>
        <Header />
        <main style="min-height: 100vh; background-color: #f9fafb; padding: 64px 16px;">
            <div style="max-width: 1280px; margin: 0 auto;">
                <!-- Center the form -->
                <div style="max-width: 500px; margin: 0 auto;">
                    <LoginForm />
                </div>
            </div>
        </main>
        <Footer />
    </div>
</template>

<script setup>
import Header from '@/components/Layout/Header.vue'
import Footer from '@/components/Layout/Footer.vue'
import LoginForm from '@/components/Form/LoginForm.vue'
</script>

<style scoped></style>