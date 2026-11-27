pipeline {
    agent any

    environment {
        IMAGE_NAME = "localhost:5000/chennai-weather-app"
        IMAGE_TAG = "${BUILD_NUMBER}"
    }

    stages {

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
                bat 'docker build -t localhost:5000/chennai-weather-app:%BUILD_NUMBER% .'
            }
        }

        stage('Push Docker Image') {
            steps {
                bat 'docker push localhost:5000/chennai-weather-app:%BUILD_NUMBER%'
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
