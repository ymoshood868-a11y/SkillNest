<template>
  <footer style="background-color: #f3f4f6; border-top: 1px solid #e5e7eb;">
    <div class="footer-wrap" style="max-width: 1280px; margin: 0 auto; padding: 48px 32px;">
      <div class="footer-grid" style="display: grid; grid-template-columns: repeat(4, 1fr); gap: 48px; margin-bottom: 32px;">
        <!-- Left Section -->
        <div>
          <div style="display: flex; align-items: center; gap: 8px; margin-bottom: 24px;">
            <div
              style="background-color: #f97316; color: white; width: 32px; height: 32px; border-radius: 6px; display: flex; align-items: center; justify-content: center; font-weight: bold;">
              S
            </div>
            <span style="font-weight: bold; font-size: 18px; color: #111827;">Studbridge</span>
          </div>
          <p style="font-size: 14px; color: #6b7280; margin-bottom: 12px;">📧 hello@studbridge.com</p>
          <p style="font-size: 14px; color: #6b7280; margin-bottom: 12px;">📞 +91 9181323 2309</p>
          <p style="font-size: 14px; color: #6b7280;">📍 Somewhere in the World</p>
        </div>

        <!-- Home Links -->
        <div>
          <h4 style="font-weight: 600; color: #111827; margin-bottom: 16px;">Home</h4>
          <ul style="list-style: none; padding: 0; margin: 0; display: flex; flex-direction: column; gap: 8px;">
            <li><a href="#" style="font-size: 14px; color: #6b7280; text-decoration: none;">Benefits</a></li>
            <li><a href="#" style="font-size: 14px; color: #6b7280; text-decoration: none;">Our Courses</a></li>
            <li><a href="#" style="font-size: 14px; color: #6b7280; text-decoration: none;">Our Testimonials</a></li>
            <li><a href="#" style="font-size: 14px; color: #6b7280; text-decoration: none;">Our FAQ</a></li>
          </ul>
        </div>

        <!-- About Us Links -->
        <div>
          <h4 style="font-weight: 600; color: #111827; margin-bottom: 16px;">About Us</h4>
          <ul style="list-style: none; padding: 0; margin: 0; display: flex; flex-direction: column; gap: 8px;">
            <li><a href="#" style="font-size: 14px; color: #6b7280; text-decoration: none;">Company</a></li>
            <li><a href="#" style="font-size: 14px; color: #6b7280; text-decoration: none;">Achievements</a></li>
            <li><a href="#" style="font-size: 14px; color: #6b7280; text-decoration: none;">Our Goals</a></li>
          </ul>
        </div>

        <!-- Social Profiles -->
        <div>
          <h4 style="font-weight: 600; color: #111827; margin-bottom: 16px;">Social Profiles</h4>
          <div style="display: flex; gap: 12px;">
            <a href="#"
              style="width: 32px; height: 32px; background-color: #d1d5db; border-radius: 6px; display: flex; align-items: center; justify-content: center; text-decoration: none; color: #111827;">f</a>
            <a href="#"
              style="width: 32px; height: 32px; background-color: #d1d5db; border-radius: 6px; display: flex; align-items: center; justify-content: center; text-decoration: none; color: #111827;">𝕏</a>
            <a href="#"
              style="width: 32px; height: 32px; background-color: #d1d5db; border-radius: 6px; display: flex; align-items: center; justify-content: center; text-decoration: none; color: #111827;">in</a>
          </div>
        </div>
      </div>

      <!-- Footer Bottom -->
      <div style="border-top: 1px solid #e5e7eb; padding-top: 24px; text-align: center;">
        <p style="font-size: 14px; color: #6b7280;">© 2023 Studbridge. All rights reserved.</p>
      </div>
    </div>
  </footer>
</template>

<script setup>
</script>

<style scoped>
@media (max-width: 1024px) {
  .footer-grid {
    grid-template-columns: repeat(2, 1fr) !important;
    gap: 24px !important;
  }
}

@media (max-width: 640px) {
  .footer-wrap {
    padding: 28px 16px !important;
  }

  .footer-grid {
    grid-template-columns: 1fr !important;
    gap: 20px !important;
  }
}
</style>