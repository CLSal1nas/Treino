CREATE TABLE users (
  id BIGINT UNSIGNED NOT NULL AUTO_INCREMENT,
  role ENUM('admin', 'trainer', 'athlete') NOT NULL,
  full_name VARCHAR(120) NOT NULL,
  email VARCHAR(150) NOT NULL,
  password_hash VARCHAR(255) NOT NULL,
  phone VARCHAR(30) NULL,
  city VARCHAR(120) NULL,
  status ENUM('active', 'inactive', 'blocked') NOT NULL DEFAULT 'active',
  last_login_at DATETIME NULL,
  created_at DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
  updated_at DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  PRIMARY KEY (id),
  UNIQUE KEY uk_users_email (email),
  KEY idx_users_role_status (role, status)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE disciplines (
  id SMALLINT UNSIGNED NOT NULL AUTO_INCREMENT,
  code VARCHAR(40) NOT NULL,
  name VARCHAR(80) NOT NULL,
  description VARCHAR(255) NULL,
  is_active TINYINT(1) NOT NULL DEFAULT 1,
  created_at DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY (id),
  UNIQUE KEY uk_disciplines_code (code)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE trainer_disciplines (
  id BIGINT UNSIGNED NOT NULL AUTO_INCREMENT,
  trainer_user_id BIGINT UNSIGNED NOT NULL,
  discipline_id SMALLINT UNSIGNED NOT NULL,
  created_at DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY (id),
  UNIQUE KEY uk_trainer_discipline (trainer_user_id, discipline_id),
  CONSTRAINT fk_trainer_disciplines_user
    FOREIGN KEY (trainer_user_id) REFERENCES users (id),
  CONSTRAINT fk_trainer_disciplines_discipline
    FOREIGN KEY (discipline_id) REFERENCES disciplines (id)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE athlete_profiles (
  id BIGINT UNSIGNED NOT NULL AUTO_INCREMENT,
  athlete_user_id BIGINT UNSIGNED NOT NULL,
  trainer_user_id BIGINT UNSIGNED NOT NULL,
  primary_discipline_id SMALLINT UNSIGNED NOT NULL,
  level ENUM('beginner', 'intermediate', 'advanced') NOT NULL DEFAULT 'intermediate',
  focus VARCHAR(180) NOT NULL,
  objective_event VARCHAR(180) NULL,
  weekly_availability VARCHAR(120) NULL,
  notes TEXT NULL,
  created_at DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
  updated_at DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  PRIMARY KEY (id),
  UNIQUE KEY uk_athlete_user (athlete_user_id),
  KEY idx_athlete_trainer (trainer_user_id),
  KEY idx_athlete_discipline (primary_discipline_id),
  CONSTRAINT fk_athlete_profiles_athlete
    FOREIGN KEY (athlete_user_id) REFERENCES users (id),
  CONSTRAINT fk_athlete_profiles_trainer
    FOREIGN KEY (trainer_user_id) REFERENCES users (id),
  CONSTRAINT fk_athlete_profiles_discipline
    FOREIGN KEY (primary_discipline_id) REFERENCES disciplines (id)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE objective_cycles (
  id BIGINT UNSIGNED NOT NULL AUTO_INCREMENT,
  athlete_profile_id BIGINT UNSIGNED NOT NULL,
  discipline_id SMALLINT UNSIGNED NOT NULL,
  milestone_months TINYINT UNSIGNED NOT NULL,
  target_title VARCHAR(180) NOT NULL,
  target_focus VARCHAR(255) NOT NULL,
  target_metric VARCHAR(180) NOT NULL,
  progress_percent DECIMAL(5,2) NOT NULL DEFAULT 0,
  start_date DATE NULL,
  target_date DATE NULL,
  notes TEXT NULL,
  created_at DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
  updated_at DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  PRIMARY KEY (id),
  UNIQUE KEY uk_objective_milestone (athlete_profile_id, milestone_months),
  KEY idx_objective_discipline (discipline_id),
  CONSTRAINT fk_objective_cycles_athlete
    FOREIGN KEY (athlete_profile_id) REFERENCES athlete_profiles (id),
  CONSTRAINT fk_objective_cycles_discipline
    FOREIGN KEY (discipline_id) REFERENCES disciplines (id)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE training_plans (
  id BIGINT UNSIGNED NOT NULL AUTO_INCREMENT,
  athlete_profile_id BIGINT UNSIGNED NOT NULL,
  trainer_user_id BIGINT UNSIGNED NOT NULL,
  discipline_id SMALLINT UNSIGNED NOT NULL,
  title VARCHAR(180) NOT NULL,
  plan_scope ENUM('weekly', 'monthly', 'cycle') NOT NULL DEFAULT 'weekly',
  week_label VARCHAR(60) NULL,
  start_date DATE NULL,
  end_date DATE NULL,
  status ENUM('draft', 'active', 'archived') NOT NULL DEFAULT 'active',
  notes TEXT NULL,
  created_at DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
  updated_at DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  PRIMARY KEY (id),
  KEY idx_plan_athlete_status (athlete_profile_id, status),
  KEY idx_plan_trainer (trainer_user_id),
  CONSTRAINT fk_training_plans_athlete
    FOREIGN KEY (athlete_profile_id) REFERENCES athlete_profiles (id),
  CONSTRAINT fk_training_plans_trainer
    FOREIGN KEY (trainer_user_id) REFERENCES users (id),
  CONSTRAINT fk_training_plans_discipline
    FOREIGN KEY (discipline_id) REFERENCES disciplines (id)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE training_sessions (
  id BIGINT UNSIGNED NOT NULL AUTO_INCREMENT,
  training_plan_id BIGINT UNSIGNED NOT NULL,
  athlete_profile_id BIGINT UNSIGNED NOT NULL,
  trainer_user_id BIGINT UNSIGNED NOT NULL,
  discipline_id SMALLINT UNSIGNED NOT NULL,
  session_date DATE NULL,
  day_of_week TINYINT UNSIGNED NULL,
  turn_label VARCHAR(40) NOT NULL,
  sequence_no TINYINT UNSIGNED NOT NULL DEFAULT 1,
  start_time TIME NULL,
  title VARCHAR(180) NOT NULL,
  notes TEXT NULL,
  expected_duration_minutes SMALLINT UNSIGNED NULL,
  status ENUM('planned', 'completed', 'partial', 'missed') NOT NULL DEFAULT 'planned',
  created_at DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
  updated_at DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  PRIMARY KEY (id),
  KEY idx_session_athlete_day (athlete_profile_id, day_of_week),
  KEY idx_session_date (session_date),
  KEY idx_session_plan (training_plan_id),
  CONSTRAINT fk_training_sessions_plan
    FOREIGN KEY (training_plan_id) REFERENCES training_plans (id),
  CONSTRAINT fk_training_sessions_athlete
    FOREIGN KEY (athlete_profile_id) REFERENCES athlete_profiles (id),
  CONSTRAINT fk_training_sessions_trainer
    FOREIGN KEY (trainer_user_id) REFERENCES users (id),
  CONSTRAINT fk_training_sessions_discipline
    FOREIGN KEY (discipline_id) REFERENCES disciplines (id)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE session_exercises (
  id BIGINT UNSIGNED NOT NULL AUTO_INCREMENT,
  training_session_id BIGINT UNSIGNED NOT NULL,
  sort_order SMALLINT UNSIGNED NOT NULL DEFAULT 1,
  exercise_name VARCHAR(180) NOT NULL,
  prescription_text VARCHAR(180) NOT NULL,
  repetitions VARCHAR(50) NULL,
  duration_seconds INT UNSIGNED NULL,
  distance_m INT UNSIGNED NULL,
  weight_kg DECIMAL(6,2) NULL,
  notes TEXT NULL,
  PRIMARY KEY (id),
  KEY idx_exercise_session_order (training_session_id, sort_order),
  CONSTRAINT fk_session_exercises_session
    FOREIGN KEY (training_session_id) REFERENCES training_sessions (id)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE video_resources (
  id BIGINT UNSIGNED NOT NULL AUTO_INCREMENT,
  trainer_user_id BIGINT UNSIGNED NOT NULL,
  athlete_profile_id BIGINT UNSIGNED NULL,
  discipline_id SMALLINT UNSIGNED NULL,
  visible_scope ENUM('group', 'individual') NOT NULL DEFAULT 'group',
  resource_type ENUM('local_file', 'youtube', 'vimeo', 'external_mp4') NOT NULL DEFAULT 'local_file',
  title VARCHAR(180) NOT NULL,
  resource_url VARCHAR(500) NOT NULL,
  description TEXT NULL,
  is_active TINYINT(1) NOT NULL DEFAULT 1,
  created_at DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
  updated_at DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  PRIMARY KEY (id),
  KEY idx_video_trainer_scope (trainer_user_id, visible_scope),
  KEY idx_video_athlete (athlete_profile_id),
  CONSTRAINT fk_video_resources_trainer
    FOREIGN KEY (trainer_user_id) REFERENCES users (id),
  CONSTRAINT fk_video_resources_athlete
    FOREIGN KEY (athlete_profile_id) REFERENCES athlete_profiles (id),
  CONSTRAINT fk_video_resources_discipline
    FOREIGN KEY (discipline_id) REFERENCES disciplines (id)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE test_catalog (
  id BIGINT UNSIGNED NOT NULL AUTO_INCREMENT,
  discipline_id SMALLINT UNSIGNED NULL,
  name VARCHAR(180) NOT NULL,
  detail VARCHAR(255) NOT NULL,
  cadence_label VARCHAR(80) NOT NULL,
  metric_name VARCHAR(180) NOT NULL,
  source_type ENUM('system', 'trainer') NOT NULL DEFAULT 'system',
  created_by_user_id BIGINT UNSIGNED NULL,
  is_active TINYINT(1) NOT NULL DEFAULT 1,
  created_at DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
  updated_at DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  PRIMARY KEY (id),
  KEY idx_test_catalog_discipline (discipline_id, source_type),
  CONSTRAINT fk_test_catalog_discipline
    FOREIGN KEY (discipline_id) REFERENCES disciplines (id),
  CONSTRAINT fk_test_catalog_creator
    FOREIGN KEY (created_by_user_id) REFERENCES users (id)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE athlete_tests (
  id BIGINT UNSIGNED NOT NULL AUTO_INCREMENT,
  athlete_profile_id BIGINT UNSIGNED NOT NULL,
  trainer_user_id BIGINT UNSIGNED NOT NULL,
  test_catalog_id BIGINT UNSIGNED NULL,
  custom_name VARCHAR(180) NULL,
  detail VARCHAR(255) NOT NULL,
  cadence_label VARCHAR(80) NOT NULL,
  metric_target VARCHAR(180) NOT NULL,
  due_date DATE NOT NULL,
  result_value VARCHAR(120) NULL,
  status ENUM('pending', 'completed', 'cancelled') NOT NULL DEFAULT 'pending',
  source_type ENUM('system', 'manual') NOT NULL DEFAULT 'system',
  completed_at DATETIME NULL,
  notes TEXT NULL,
  created_at DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
  updated_at DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  PRIMARY KEY (id),
  KEY idx_athlete_tests_due (athlete_profile_id, due_date),
  KEY idx_athlete_tests_status (status),
  CONSTRAINT fk_athlete_tests_athlete
    FOREIGN KEY (athlete_profile_id) REFERENCES athlete_profiles (id),
  CONSTRAINT fk_athlete_tests_trainer
    FOREIGN KEY (trainer_user_id) REFERENCES users (id),
  CONSTRAINT fk_athlete_tests_catalog
    FOREIGN KEY (test_catalog_id) REFERENCES test_catalog (id)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE session_checkins (
  id BIGINT UNSIGNED NOT NULL AUTO_INCREMENT,
  athlete_profile_id BIGINT UNSIGNED NOT NULL,
  training_session_id BIGINT UNSIGNED NOT NULL,
  created_by_user_id BIGINT UNSIGNED NOT NULL,
  status ENUM('completed', 'partial', 'missed') NOT NULL,
  effort_rpe TINYINT UNSIGNED NULL,
  notes TEXT NULL,
  checked_at DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY (id),
  KEY idx_checkins_athlete_date (athlete_profile_id, checked_at),
  KEY idx_checkins_session (training_session_id),
  CONSTRAINT fk_session_checkins_athlete
    FOREIGN KEY (athlete_profile_id) REFERENCES athlete_profiles (id),
  CONSTRAINT fk_session_checkins_session
    FOREIGN KEY (training_session_id) REFERENCES training_sessions (id),
  CONSTRAINT fk_session_checkins_creator
    FOREIGN KEY (created_by_user_id) REFERENCES users (id)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
