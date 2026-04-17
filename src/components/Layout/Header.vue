<template>
  <header class="site-header" style="background-color: #f1f1f3; border-bottom: 1px solid #e5e7eb;">
    <!-- Top Banner -->
    <div class="top-banner"
      style="background-color: #f59e0b; color: white; font-size: 13px; padding: 8px 16px; display: flex; align-items: center; justify-content: center; border-radius: 4px; margin: 10px 12px 0;">
      <span>Free Courses ✨ Sale Ends Soon, Get It Now</span>
      <span style="margin-left: 10px;">→</span>
    </div>

    <!-- Navigation Bar -->
    <nav class="main-nav" style="padding: 10px 44px 14px; display: flex; align-items: center; justify-content: space-between;">
      <!-- Logo -->
      <div class="brand-wrap" style="display: flex; align-items: center; gap: 10px;">
        <img src="@/assets/logo.png" alt="SkillNest logo"
          style="width: 34px; height: 34px; border-radius: 8px; object-fit: cover; display: block;" />
        <span style="font-size: 18px; font-weight: 700; color: #111827; letter-spacing: 0.2px;">SkillNest</span>
      </div>

      <!-- Navigation Links -->
      <div class="nav-links" style="display: flex; align-items: center; gap: 8px; margin-left: 0;">
        <router-link to="/" class="nav-link"
          style="color: #374151; font-weight: 500; font-size: 13px; text-decoration: none; background: #ececef; border-radius: 6px; padding: 8px 13px;">Home</router-link>
        <router-link to="/courses" class="nav-link"
          style="color: #374151; font-weight: 500; font-size: 13px; text-decoration: none; padding: 8px 13px;">Courses</router-link>
        <router-link to="/about" class="nav-link"
          style="color: #374151; font-weight: 500; font-size: 13px; text-decoration: none; padding: 8px 13px;">About
          Us</router-link>
        <router-link to="/pricing" class="nav-link"
          style="color: #374151; font-weight: 500; font-size: 13px; text-decoration: none; padding: 8px 13px;">Pricing</router-link>
        <router-link to="/contact" class="nav-link"
          style="color: #374151; font-weight: 500; font-size: 13px; text-decoration: none; padding: 8px 13px;">Contact</router-link>
      </div>

      <!-- Auth Buttons -->
      <div class="auth-links" style="display: flex; align-items: center; gap: 16px;">
        <router-link to="/signup" class="nav-link"
          style="color: #374151; font-weight: 500; font-size: 13px; text-decoration: none;">
          Sign Up
        </router-link>
        <router-link to="/login" class="login-btn"
          style="background-color: #f59e0b; color: white; padding: 8px 16px; border-radius: 6px; font-size: 13px; font-weight: 500; text-decoration: none; display: inline-block;">
          Login
        </router-link>
      </div>
    </nav>
  </header>
</template>

<script setup>
</script>

<style scoped>
.nav-link {
  transition: color 0.2s ease;
}

.nav-link:hover {
  color: #f97316 !important;
}

.login-btn {
  transition: background-color 0.2s ease, transform 0.2s ease;
}

.login-btn:hover {
  color: #ffffff !important;
  background-color: #d97706 !important;
  transform: translateY(-1px);
}

.login-btn:active {
  transform: translateY(0);
}

@media (max-width: 1024px) {
  .main-nav {
    flex-wrap: wrap;
    gap: 10px;
    padding: 10px 16px 14px !important;
  }

  .brand-wrap {
    order: 1;
  }

  .auth-links {
    order: 2;
    margin-left: auto;
  }

  .nav-links {
    order: 3;
    width: 100%;
    justify-content: center;
    flex-wrap: wrap;
    margin-left: 0 !important;
  }
}

@media (max-width: 640px) {
  .top-banner {
    font-size: 11px !important;
    padding: 8px 10px !important;
  }

  .brand-wrap span {
    font-size: 15px !important;
  }

  .nav-links {
    gap: 4px !important;
    justify-content: flex-start;
  }

  .nav-links .nav-link {
    font-size: 12px !important;
    padding: 7px 10px !important;
  }

  .auth-links {
    gap: 10px !important;
  }

  .auth-links .nav-link,
  .auth-links .login-btn {
    font-size: 12px !important;
  }
}
</style>