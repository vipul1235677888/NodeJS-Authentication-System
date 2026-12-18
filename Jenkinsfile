pipeline {
    agent any

    options {
        skipDefaultCheckout(true)
        timestamps()
        disableConcurrentBuilds()
        timeout(time: 20, unit: 'MINUTES')
    }

    stages {
        stage('Checkout') {
            steps {
                checkout scm
            }
        }

        stage('Validate') {
            steps {
                sh '''
                    echo "Node version:"
                    node --version

                    echo "NPM version:"
                    npm --version

                    npm ci
                    npm test
                    node --check routes/authRoutes.js
                '''
            }
        }

        stage('Deploy') {
            steps {
                script {
                    def environments = [
                        'test': 'test',
                        'uat': 'uat',
                        'main': 'prod'
                    ]

                    def deployEnv = environments[env.BRANCH_NAME]

                    if (deployEnv == null) {
                        echo "No deployment configured for ${env.BRANCH_NAME}"
                    } else {
                        sh """
                            sudo -n /usr/local/sbin/deploy-node-auth \
                                '${deployEnv}' "\$WORKSPACE"
                        """
                    }
                }
            }
        }
    }

    post {
        success {
            echo "Pipeline successful: ${env.BRANCH_NAME}"
        }
        failure {
            echo "Pipeline failed: ${env.BRANCH_NAME}"
        }
    }
}
