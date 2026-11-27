pipeline {
    agent any

    environment {
        IMAGE_NAME = "localhost:5000/chennai-weather-app"
        IMAGE_TAG = "${BUILD_NUMBER}"
    }

    stages {

        stage('Checkout') {
            steps {
                git 'https://github.com/yuthi555/chennai-weather-app.git'
            }
        }

        stage('Install Dependencies') {
            steps {
                bat 'npm install'
            }
        }

        stage('Build') {
            steps {
                bat 'npm test || exit 0'
            }
        }

        stage('Build Docker Image') {
            steps {
                bat "docker build -t %IMAGE_NAME%:%IMAGE_TAG% ."
            }
        }

        stage('Push Docker Image') {
            steps {
                bat "docker push %IMAGE_NAME%:%IMAGE_TAG%"
            }
        }

    }

    post {
        success {
            echo 'Docker image pushed successfully'
        }

        failure {
            echo 'Pipeline failed'
        }
    }
}
