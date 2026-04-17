<template>
    <section class="testimonial-section">
        <div class="container">

            <!-- Header -->
            <div class="header">
                <h2>Students Testimonials</h2>
                <p>
                    Learn from what our students say about our courses.
                </p>
            </div>

            <!-- Testimonials Grid -->
            <div class="testimonials-grid">

                <div class="testimonial-card" v-for="(item, index) in testimonials" :key="index">

                    <!-- Avatar -->
                    <div class="avatar-section">
                        <div class="avatar">
                            {{ item.initials }}
                        </div>
                    </div>

                    <!-- Content -->
                    <div class="content-section">
                        <p class="testimonial-text">
                            {{ item.text }}
                        </p>

                        <div class="student-info">
                            <h4>{{ item.name }}</h4>
                            <p class="role">{{ item.role }}</p>
                        </div>
                    </div>

                </div>

            </div>

        </div>
    </section>
</template>

<script setup>
import { ref } from 'vue'

const testimonials = ref([
    {
        name: 'Sarah L.',
        role: 'Product Designer',
        text: 'The web design course provided me with a solid foundation and practical skills I needed to advance my career.',
        initials: 'SL'
    },
    {
        name: 'John D.',
        role: 'Full Stack Developer',
        text: 'Outstanding courses with practical projects. The instructors were very knowledgeable.',
        initials: 'JD'
    },
    {
        name: 'Emma W.',
        role: 'UI/UX Developer',
        text: 'Excellent learning materials and helpful mentors. This course accelerated my learning.',
        initials: 'EW'
    },
    {
        name: 'Michael R.',
        role: 'Web Developer',
        text: 'The curriculum is well-structured and comprehensive. I gained valuable insights.',
        initials: 'MR'
    }
])
</script>

<style scoped>
.testimonial-section {
    padding: 60px 16px;
    background: #ffffff;
}

.container {
    max-width: 1280px;
    margin: 0 auto;
}

/* Header */
.header {
    text-align: center;
    margin-bottom: 50px;
}

.header h2 {
    font-size: 32px;
    font-weight: 700;
    margin-bottom: 12px;
}

.header p {
    font-size: 14px;
    color: #6b7280;
}

/* Grid */
.testimonials-grid {
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
    gap: 30px;
}

/* Card */
.testimonial-card {
    display: flex;
    gap: 20px;
    border: 1px solid #e5e7eb;
    padding: 20px;
    border-radius: 8px;
}

/* Avatar */
.avatar {
    width: 60px;
    height: 60px;
    border-radius: 50%;
    background: orange;
    color: white;
    display: flex;
    align-items: center;
    justify-content: center;
    font-weight: bold;
}

/* Text */
.testimonial-text {
    font-size: 14px;
    margin-bottom: 10px;
}

/* Name */
.student-info h4 {
    margin: 0;
}

.role {
    font-size: 12px;
    color: gray;
}
</style>