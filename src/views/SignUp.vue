<template>
    <div class="signup-page">
        <Header />

        <main class="signup-main">
            <div class="signup-container">
                <section class="signup-layout">
                    <div class="testimonials-side">
                        <h2>Students Testimonials</h2>
                        <p>
                            Lorem ipsum dolor sit amet consectetur. Tempus tincidunt etiam eget elit id imperdiet et.
                            Cras eu sit dignissim lorem nibh et. Ac cum eget habitasse in velit fringilla feugiat
                            senectus in.
                        </p>

                        <div class="testimonial-card">
                            <p class="testimonial-text">
                                The web design course provided a solid foundation for me. The instructors were
                                knowledgeable and supportive, and the interactive learning environment was engaging.
                                I highly recommend it!
                            </p>

                            <div class="testimonial-bottom">
                                <div class="testimonial-user">
                                    <div class="avatar">👩</div>
                                    <span>Sarah L.</span>
                                </div>
                                <button type="button" class="read-more-btn">Read More</button>
                            </div>
                        </div>

                        <div class="testimonial-arrows">
                            <button type="button" aria-label="Previous testimonial">←</button>
                            <button type="button" aria-label="Next testimonial">→</button>
                        </div>
                    </div>

                    <div class="form-side">
                        <div class="form-card">
                            <SignUpForm />
                        </div>
                    </div>
                </section>
            </div>
        </main>

        <Footer />
    </div>
</template>

<script setup>
import Header from '@/components/Layout/Header.vue'
import Footer from '@/components/Layout/Footer.vue'
import SignUpForm from '@/components/Form/SignUpForm.vue'
</script>

<style scoped>
.signup-page {
    background: #f1f1f3;
    min-height: 100vh;
}

.signup-main {
    padding: 56px 16px 72px;
}

.signup-container {
    max-width: 1280px;
    margin: 0 auto;
}

.signup-layout {
    display: grid;
    grid-template-columns: 1.15fr 0.85fr;
    gap: 56px;
    align-items: center;
}

.testimonials-side h2 {
    font-size: 44px;
    font-weight: 700;
    color: #1f2937;
    margin: 0 0 14px;
}

.testimonials-side>p {
    margin: 0;
    font-size: 14px;
    line-height: 1.7;
    color: #6b7280;
    max-width: 650px;
}

.testimonial-card {
    margin-top: 48px;
    background: #ffffff;
    border-radius: 10px;
    border: 1px solid #ececf0;
    padding: 30px;
}

.testimonial-text {
    margin: 0 0 28px;
    font-size: 15px;
    line-height: 1.7;
    color: #374151;
}

.testimonial-bottom {
    display: flex;
    align-items: center;
    justify-content: space-between;
}

.testimonial-user {
    display: flex;
    align-items: center;
    gap: 12px;
    color: #111827;
    font-weight: 600;
}

.avatar {
    width: 40px;
    height: 40px;
    border-radius: 8px;
    background: #f3e8ff;
    display: flex;
    align-items: center;
    justify-content: center;
}

.read-more-btn {
    border: 1px solid #ececf0;
    border-radius: 8px;
    background: #fafafa;
    color: #1f2937;
    font-size: 14px;
    font-weight: 500;
    padding: 10px 18px;
    cursor: pointer;
}

.testimonial-arrows {
    margin-top: 16px;
    display: flex;
    justify-content: flex-end;
    gap: 10px;
}

.testimonial-arrows button {
    width: 42px;
    height: 42px;
    border-radius: 8px;
    border: 1px solid #ececf0;
    background: #ffffff;
    color: #111827;
    font-size: 20px;
    cursor: pointer;
}

.form-side {
    display: flex;
    justify-content: flex-end;
}

.form-card {
    width: 100%;
    max-width: 520px;
    background: #ffffff;
    border: 1px solid #ececf0;
    border-radius: 12px;
    padding: 42px 30px;
}

@media (max-width: 1100px) {
    .signup-layout {
        grid-template-columns: 1fr;
        gap: 32px;
    }

    .form-side {
        justify-content: flex-start;
    }

    .testimonials-side h2 {
        font-size: 34px;
    }
}

@media (max-width: 640px) {
    .signup-main {
        padding: 28px 12px 44px;
    }

    .testimonials-side h2 {
        font-size: 28px;
    }

    .testimonial-card {
        margin-top: 22px;
        padding: 18px;
    }

    .testimonial-bottom {
        flex-direction: column;
        align-items: flex-start;
        gap: 10px;
    }

    .testimonial-arrows {
        justify-content: flex-start;
    }

    .form-card {
        padding: 24px 16px;
    }
}
</style>
