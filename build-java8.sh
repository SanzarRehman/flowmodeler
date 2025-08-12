#!/bin/bash

# Set JAVA_HOME to Java 8
export JAVA_HOME=/Library/Java/JavaVirtualMachines/temurin-8.jdk/Contents/Home
export PATH=$JAVA_HOME/bin:$PATH

echo "Using Java version:"
java -version

echo "Building Flow project with Java 8..."
mvn clean install -DskipTests

echo "Build completed!"