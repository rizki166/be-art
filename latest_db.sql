-- MySQL dump 10.13  Distrib 8.0.43, for Linux (x86_64)
--
-- Host: localhost    Database: pilates
-- ------------------------------------------------------
-- Server version	8.0.43-0ubuntu0.22.04.1

/*!40101 SET @OLD_CHARACTER_SET_CLIENT=@@CHARACTER_SET_CLIENT */;
/*!40101 SET @OLD_CHARACTER_SET_RESULTS=@@CHARACTER_SET_RESULTS */;
/*!40101 SET @OLD_COLLATION_CONNECTION=@@COLLATION_CONNECTION */;
/*!50503 SET NAMES utf8mb4 */;
/*!40103 SET @OLD_TIME_ZONE=@@TIME_ZONE */;
/*!40103 SET TIME_ZONE='+00:00' */;
/*!40014 SET @OLD_UNIQUE_CHECKS=@@UNIQUE_CHECKS, UNIQUE_CHECKS=0 */;
/*!40014 SET @OLD_FOREIGN_KEY_CHECKS=@@FOREIGN_KEY_CHECKS, FOREIGN_KEY_CHECKS=0 */;
/*!40101 SET @OLD_SQL_MODE=@@SQL_MODE, SQL_MODE='NO_AUTO_VALUE_ON_ZERO' */;
/*!40111 SET @OLD_SQL_NOTES=@@SQL_NOTES, SQL_NOTES=0 */;

--
-- Table structure for table `booking_class`
--

DROP TABLE IF EXISTS `booking_class`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `booking_class` (
  `id` int NOT NULL AUTO_INCREMENT,
  `created_at` datetime NOT NULL,
  `updated_at` datetime NOT NULL,
  `user_id` int DEFAULT NULL,
  `class_id` int DEFAULT NULL,
  PRIMARY KEY (`id`),
  KEY `FK_59199f67ccc6884902a63338f5a` (`user_id`),
  KEY `FK_aad289b71a17d9931524edd7098` (`class_id`),
  CONSTRAINT `FK_59199f67ccc6884902a63338f5a` FOREIGN KEY (`user_id`) REFERENCES `users` (`id`),
  CONSTRAINT `FK_aad289b71a17d9931524edd7098` FOREIGN KEY (`class_id`) REFERENCES `classes` (`id`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `booking_class`
--

LOCK TABLES `booking_class` WRITE;
/*!40000 ALTER TABLE `booking_class` DISABLE KEYS */;
/*!40000 ALTER TABLE `booking_class` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `booking_classes`
--

DROP TABLE IF EXISTS `booking_classes`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `booking_classes` (
  `id` int NOT NULL AUTO_INCREMENT,
  `created_at` datetime NOT NULL,
  `user_id` int DEFAULT NULL,
  `class_id` int DEFAULT NULL,
  PRIMARY KEY (`id`),
  KEY `FK_430556c5a0d2304bc495ae10897` (`user_id`),
  KEY `FK_c214333cda4a352c88e0b093455` (`class_id`),
  CONSTRAINT `FK_430556c5a0d2304bc495ae10897` FOREIGN KEY (`user_id`) REFERENCES `users` (`id`),
  CONSTRAINT `FK_c214333cda4a352c88e0b093455` FOREIGN KEY (`class_id`) REFERENCES `classes` (`id`)
) ENGINE=InnoDB AUTO_INCREMENT=3 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `booking_classes`
--

LOCK TABLES `booking_classes` WRITE;
/*!40000 ALTER TABLE `booking_classes` DISABLE KEYS */;
INSERT INTO `booking_classes` VALUES (1,'2025-11-24 11:36:15',2,11),(2,'2025-11-24 12:10:42',2,12);
/*!40000 ALTER TABLE `booking_classes` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `classes`
--

DROP TABLE IF EXISTS `classes`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `classes` (
  `id` int NOT NULL AUTO_INCREMENT,
  `name_class` varchar(100) NOT NULL,
  `type_class` varchar(100) NOT NULL,
  `instructor` varchar(50) NOT NULL,
  `duration` varchar(50) NOT NULL,
  `capacity` varchar(50) NOT NULL,
  `credit_required` varchar(50) NOT NULL,
  `date` timestamp NOT NULL,
  `status` varchar(50) NOT NULL,
  `created_at` timestamp(6) NOT NULL DEFAULT CURRENT_TIMESTAMP(6),
  `updated_at` timestamp(6) NOT NULL DEFAULT CURRENT_TIMESTAMP(6) ON UPDATE CURRENT_TIMESTAMP(6),
  PRIMARY KEY (`id`)
) ENGINE=InnoDB AUTO_INCREMENT=17 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `classes`
--

LOCK TABLES `classes` WRITE;
/*!40000 ALTER TABLE `classes` DISABLE KEYS */;
INSERT INTO `classes` VALUES (5,'asd','newbie','genta','20','1','1','2025-11-19 08:42:00','completed','2025-11-19 04:38:07.717371','2025-11-19 09:29:31.049000'),(6,'rizki','ez','rizki','10','1','2','2025-11-20 04:38:00','completed','2025-11-19 04:38:36.472015','2025-11-20 06:18:23.212000'),(7,'testin','01','1','1','1','1','2025-11-20 04:39:00','completed','2025-11-19 04:39:58.272613','2025-11-20 06:18:23.212000'),(11,'rizki','riki','rikziak','60','6','1','2025-11-23 10:00:00','completed','2025-11-24 04:16:58.939228','2025-11-24 04:17:03.393000'),(12,'rizki','riki','rikziak','60','6','1','2025-11-23 10:00:00','completed','2025-11-24 04:16:58.989079','2025-11-24 04:17:03.393000'),(13,'rizki','hard','rizki','40','2','2','2025-11-23 10:00:00','completed','2025-11-24 04:17:23.388319','2025-11-24 04:17:36.210000'),(14,'rizki','hard','rizki','40','2','2','2025-11-23 10:00:00','completed','2025-11-24 04:17:23.421224','2025-11-24 04:17:36.210000'),(15,'rizki','rizkii`','rizkii2222','90','90','10','2025-11-23 10:00:00','active','2025-11-24 07:47:39.378951','2025-11-24 07:47:39.378951'),(16,'rizki','rizkii`','rizkii2222','90','90','10','2025-11-23 10:00:00','active','2025-11-24 07:47:39.428465','2025-11-24 07:47:39.428465');
/*!40000 ALTER TABLE `classes` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `credits`
--

DROP TABLE IF EXISTS `credits`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `credits` (
  `id` int NOT NULL AUTO_INCREMENT,
  `total_credit` int NOT NULL DEFAULT '0',
  `remaining_credit` int NOT NULL DEFAULT '0',
  `expired_at` timestamp NULL DEFAULT NULL,
  `user_id` int NOT NULL,
  `package_id` int DEFAULT NULL,
  `payment_id` int DEFAULT NULL,
  `created_at` datetime(6) NOT NULL DEFAULT CURRENT_TIMESTAMP(6),
  `updated_at` datetime(6) NOT NULL DEFAULT CURRENT_TIMESTAMP(6) ON UPDATE CURRENT_TIMESTAMP(6),
  `time_ago` timestamp NULL DEFAULT NULL,
  PRIMARY KEY (`id`),
  KEY `FK_9c851614a395442d05c3aa6d7b2` (`package_id`),
  KEY `FK_47411fd61355a96b8e4d7aabb56` (`user_id`),
  KEY `FK_22eea3c7b6443491d13030362c5` (`payment_id`),
  CONSTRAINT `FK_22eea3c7b6443491d13030362c5` FOREIGN KEY (`payment_id`) REFERENCES `payments` (`id`) ON DELETE SET NULL,
  CONSTRAINT `FK_47411fd61355a96b8e4d7aabb56` FOREIGN KEY (`user_id`) REFERENCES `users` (`id`) ON DELETE CASCADE,
  CONSTRAINT `FK_9c851614a395442d05c3aa6d7b2` FOREIGN KEY (`package_id`) REFERENCES `packages` (`id`) ON DELETE SET NULL
) ENGINE=InnoDB AUTO_INCREMENT=48 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `credits`
--

LOCK TABLES `credits` WRITE;
/*!40000 ALTER TABLE `credits` DISABLE KEYS */;
INSERT INTO `credits` VALUES (1,10,10,'2025-11-28 10:17:05',2,4,NULL,'2025-11-20 17:17:05.098000','2025-11-24 11:20:09.027895','2025-11-20 10:17:05'),(2,10,5,'2025-11-29 02:33:21',2,4,NULL,'2025-11-21 09:33:20.832000','2025-11-24 12:10:42.000000','2025-11-21 02:33:21'),(3,20,0,'2025-11-11 08:01:37',2,3,NULL,'2025-11-24 15:01:37.329000','2025-11-24 15:01:37.334686','2025-11-24 08:01:37'),(4,20,0,'2025-11-11 08:04:40',2,3,NULL,'2025-11-24 15:04:39.970000','2025-11-24 15:04:39.973279','2025-11-24 08:04:40'),(5,20,0,'2025-12-04 08:41:39',2,3,NULL,'2025-11-24 15:41:39.455000','2025-11-24 15:41:39.458900','2025-11-24 08:41:39'),(8,20,0,'2025-12-04 09:23:43',2,3,NULL,'2025-11-24 16:23:43.322000','2025-11-24 16:23:43.327314','2025-11-24 09:23:43'),(9,20,0,'2025-12-04 09:23:43',2,3,NULL,'2025-11-24 16:23:43.429000','2025-11-24 16:23:43.435305','2025-11-24 09:23:43'),(10,20,0,'2025-12-04 09:23:44',2,3,NULL,'2025-11-24 16:23:43.526000','2025-11-24 16:23:43.529967','2025-11-24 09:23:44'),(11,20,0,'2025-12-04 09:23:44',2,3,NULL,'2025-11-24 16:23:43.743000','2025-11-24 16:23:43.746349','2025-11-24 09:23:44'),(12,2,0,'2025-12-02 09:24:35',2,4,NULL,'2025-11-24 16:24:35.042000','2025-11-24 16:24:35.045468','2025-11-24 09:24:35'),(13,2,0,'2025-12-02 09:27:14',2,4,NULL,'2025-11-24 16:27:13.565000','2025-11-24 16:27:13.570821','2025-11-24 09:27:14'),(21,2,0,'2025-12-02 09:54:04',2,4,NULL,'2025-11-24 16:54:03.694000','2025-11-24 16:54:03.698898','2025-11-24 09:54:04'),(23,2,0,'2025-12-02 09:56:19',2,4,NULL,'2025-11-24 16:56:18.744000','2025-11-24 16:56:18.579599','2025-11-24 09:56:19'),(26,2,0,'2025-12-02 09:57:54',2,4,NULL,'2025-11-24 16:57:53.711000','2025-11-24 16:57:53.550970','2025-11-24 09:57:54'),(27,2,0,'2025-12-02 10:06:32',2,4,NULL,'2025-11-24 17:06:32.088000','2025-11-24 17:06:31.999410','2025-11-24 10:06:32'),(29,2,0,'2025-12-02 10:08:12',2,4,NULL,'2025-11-24 17:08:11.623000','2025-11-24 17:08:11.584742','2025-11-24 10:08:12'),(30,2,0,'2025-12-02 10:08:13',2,4,NULL,'2025-11-24 17:08:13.071000','2025-11-24 17:08:13.038781','2025-11-24 10:08:13'),(31,2,0,'2025-12-02 10:08:14',2,4,NULL,'2025-11-24 17:08:14.347000','2025-11-24 17:08:14.324464','2025-11-24 10:08:14'),(32,2,0,'2025-12-02 10:08:16',2,4,NULL,'2025-11-24 17:08:15.560000','2025-11-24 17:08:15.545501','2025-11-24 10:08:16'),(33,2,0,'2025-12-02 10:08:18',2,4,NULL,'2025-11-24 17:08:17.620000','2025-11-24 17:08:17.620512','2025-11-24 10:08:18'),(34,2,0,'2025-12-02 10:08:19',2,4,NULL,'2025-11-24 17:08:18.503000','2025-11-24 17:08:18.509176','2025-11-24 10:08:19'),(35,2,0,'2025-12-02 10:08:19',2,4,NULL,'2025-11-24 17:08:19.489000','2025-11-24 17:08:19.503154','2025-11-24 10:08:19'),(36,2,0,'2025-12-02 10:08:20',2,4,NULL,'2025-11-24 17:08:20.418000','2025-11-24 17:08:20.440506','2025-11-24 10:08:20'),(37,2,0,'2025-12-02 10:08:21',2,4,NULL,'2025-11-24 17:08:21.294000','2025-11-24 17:08:21.323726','2025-11-24 10:08:21'),(38,2,0,'2025-12-02 10:08:22',2,4,NULL,'2025-11-24 17:08:21.951000','2025-11-24 17:08:21.988310','2025-11-24 10:08:22'),(39,2,0,'2025-12-02 10:27:17',2,4,NULL,'2025-11-24 17:27:17.437000','2025-11-24 17:27:17.511317','2025-11-24 10:27:17'),(40,2,0,'2025-12-02 10:27:30',2,4,NULL,'2025-11-24 17:27:29.704000','2025-11-24 17:27:29.644460','2025-11-24 10:27:30'),(44,2,0,'2025-12-02 10:31:57',2,4,NULL,'2025-11-24 17:31:57.381000','2025-11-24 17:31:57.395138','2025-11-24 10:31:57'),(45,2,0,'2025-12-02 10:31:58',2,4,NULL,'2025-11-24 17:31:58.190000','2025-11-24 17:31:58.211103','2025-11-24 10:31:58');
/*!40000 ALTER TABLE `credits` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `instructure`
--

DROP TABLE IF EXISTS `instructure`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `instructure` (
  `id` int NOT NULL AUTO_INCREMENT,
  `name` varchar(100) NOT NULL,
  `image` varchar(255) DEFAULT NULL,
  PRIMARY KEY (`id`)
) ENGINE=InnoDB AUTO_INCREMENT=7 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `instructure`
--

LOCK TABLES `instructure` WRITE;
/*!40000 ALTER TABLE `instructure` DISABLE KEYS */;
INSERT INTO `instructure` VALUES (6,'Billiard','1762315725558-450052201.jpg');
/*!40000 ALTER TABLE `instructure` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `migrations`
--

DROP TABLE IF EXISTS `migrations`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `migrations` (
  `id` int NOT NULL AUTO_INCREMENT,
  `timestamp` bigint NOT NULL,
  `name` varchar(255) NOT NULL,
  PRIMARY KEY (`id`)
) ENGINE=InnoDB AUTO_INCREMENT=18 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `migrations`
--

LOCK TABLES `migrations` WRITE;
/*!40000 ALTER TABLE `migrations` DISABLE KEYS */;
INSERT INTO `migrations` VALUES (1,1758034626282,'UsersTable1758034626282'),(2,1758170159212,'AdjustmentUserTable1758170159212'),(3,1759309624388,'ChangeDeleteTableColumn1759309624388'),(4,1762237308511,'CreateInstructureTable1762237308511'),(6,1731220000000,'PackageUpdate1731220000000'),(7,1762761469071,'Payments1762761469071'),(8,1763434648589,'FixUser1763434648589'),(9,1763435164849,'FixUsers1763435164849'),(10,1763522120611,'Timetables1763522120611'),(11,1763622723095,'Credits1763622723095'),(12,1763626207402,' Fixcredits1763626207402'),(13,1763630031899,' Fixpayment1763630031899'),(14,1763630673216,' Fixpaymenttt1763630673216'),(15,1763955063897,' Booking1763955063897'),(16,1763957277294,' FixBooking1763957277294'),(17,1763971323804,' AddcolumnUsers1763971323804');
/*!40000 ALTER TABLE `migrations` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `packages`
--

DROP TABLE IF EXISTS `packages`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `packages` (
  `id` int NOT NULL AUTO_INCREMENT,
  `name` varchar(100) NOT NULL,
  `validity` int NOT NULL,
  `total_sold` int NOT NULL DEFAULT '0',
  `revenue` int NOT NULL DEFAULT '0',
  `credit` int NOT NULL DEFAULT '0',
  `discount` int NOT NULL DEFAULT '0',
  `price` int NOT NULL DEFAULT '0',
  `active_package_member` int NOT NULL DEFAULT '0',
  `expired_package_member` int NOT NULL DEFAULT '0',
  `created_at` timestamp(6) NOT NULL DEFAULT CURRENT_TIMESTAMP(6),
  `updated_at` timestamp(6) NOT NULL DEFAULT CURRENT_TIMESTAMP(6) ON UPDATE CURRENT_TIMESTAMP(6),
  PRIMARY KEY (`id`)
) ENGINE=InnoDB AUTO_INCREMENT=6 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `packages`
--

LOCK TABLES `packages` WRITE;
/*!40000 ALTER TABLE `packages` DISABLE KEYS */;
INSERT INTO `packages` VALUES (3,'sample',10,4,400000,20,0,100000,0,0,'2025-11-10 03:14:13.518661','2025-11-24 09:23:43.000000'),(4,'example',8,20,10000000,2,0,500000,0,0,'2025-11-11 08:03:11.267546','2025-11-24 10:31:58.000000'),(5,'rizki',2,0,0,2,10,100000,0,0,'2025-11-24 09:28:46.522571','2025-11-24 09:28:46.522571');
/*!40000 ALTER TABLE `packages` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `payments`
--

DROP TABLE IF EXISTS `payments`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `payments` (
  `id` int NOT NULL AUTO_INCREMENT,
  `user_id` int NOT NULL,
  `package_id` int NOT NULL,
  `amount` int NOT NULL DEFAULT '0',
  `payment_method` varchar(50) NOT NULL,
  `name_in_card` varchar(255) DEFAULT NULL,
  `card_number` varchar(255) DEFAULT NULL,
  `card_expired` varchar(255) DEFAULT NULL,
  `cvv_cvc` varchar(255) DEFAULT NULL,
  `email` varchar(255) DEFAULT NULL,
  `phone_number` varchar(255) DEFAULT NULL,
  `status` varchar(255) NOT NULL DEFAULT 'pending',
  `created_at` timestamp(6) NOT NULL DEFAULT CURRENT_TIMESTAMP(6),
  `updated_at` timestamp(6) NOT NULL DEFAULT CURRENT_TIMESTAMP(6) ON UPDATE CURRENT_TIMESTAMP(6),
  `transaction_id` varchar(100) NOT NULL,
  PRIMARY KEY (`id`),
  KEY `FK_427785468fb7d2733f59e7d7d39` (`user_id`),
  KEY `FK_2d5b0d1d593ced169c1ac99d635` (`package_id`),
  CONSTRAINT `FK_2d5b0d1d593ced169c1ac99d635` FOREIGN KEY (`package_id`) REFERENCES `packages` (`id`),
  CONSTRAINT `FK_427785468fb7d2733f59e7d7d39` FOREIGN KEY (`user_id`) REFERENCES `users` (`id`)
) ENGINE=InnoDB AUTO_INCREMENT=69 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `payments`
--

LOCK TABLES `payments` WRITE;
/*!40000 ALTER TABLE `payments` DISABLE KEYS */;
INSERT INTO `payments` VALUES (1,2,3,100000,'credit_card','Rizki Muhamad','4111111111111111','12/26','123','rizki@example.com','08123456789','pending','2025-11-10 09:09:58.192086','2025-11-10 09:09:58.192086',''),(2,2,3,100000,'credit_card','Rizki Muhamad','4111111111111111','12/26','123','rizki@example.com','08123456789','pending','2025-11-10 09:20:58.660802','2025-11-10 09:20:58.660802',''),(3,2,3,100000,'credit_card','rizki','924385439','11/23','123','rizkimuhamad953@gmail.com','085810407812','pending','2025-11-13 08:34:06.874261','2025-11-13 08:34:06.874261',''),(4,2,3,100000,'credit_card','Rizki Muhamad','4111111111111111','12/26','123','rizki@example.com','08123456789','pending','2025-11-17 09:14:07.709471','2025-11-17 09:14:07.709471',''),(5,2,3,100000,'credit_card','SAMPLE','4111111111111111','12/28','123','rizki@example.com','08123456789','success','2025-11-20 08:34:22.943844','2025-11-20 08:34:22.000000',''),(6,2,4,500000,'credit_card','SAMPLE','4111111111111111','12/28','123','rizki@example.com','08123456789','success','2025-11-20 08:34:34.370235','2025-11-20 08:34:34.000000',''),(7,2,4,500000,'credit_card','SAMPLE','4111111111111111','12/28','123','rizki@example.com','08123456789','success','2025-11-20 08:34:53.220356','2025-11-20 08:34:53.000000',''),(8,2,4,500000,'credit_card','SAMPLE','4111111111111111','12/28','123','rizki@example.com','08123456789','success','2025-11-20 08:36:23.787644','2025-11-20 08:36:23.000000',''),(9,2,4,500000,'credit_card','SAMPLE','4111111111111111','12/28','123','rizki@example.com','08123456789','success','2025-11-20 08:38:05.827148','2025-11-20 08:38:05.000000',''),(10,2,4,500000,'credit_card','SAMPLE','4111111111111111','12/28','123','rizki@example.com','08123456789','success','2025-11-20 08:39:45.012550','2025-11-20 08:39:45.012550',''),(11,2,4,500000,'credit_card','SAMPLE','4111111111111111','12/28','123','rizki@example.com','08123456789','success','2025-11-20 09:15:40.571666','2025-11-20 09:15:40.571666',''),(12,2,4,500000,'credit_card','SAMPLE','4111111111111111','12/28','123','rizki@example.com','08123456789','success','2025-11-20 09:16:39.412349','2025-11-20 09:16:39.412349',''),(13,2,4,500000,'credit_card','SAMPLE','4111111111111111','12/28','123','rizki@example.com','08123456789','success','2025-11-20 09:23:02.154023','2025-11-20 09:23:02.154023',''),(14,2,4,500000,'credit_card','SAMPLE','4111111111111111','12/28','123','rizki@example.com','08123456789','success','2025-11-20 09:26:18.345704','2025-11-20 09:26:18.345704',''),(15,2,4,500000,'credit_card','SAMPLE','4111111111111111','12/28','123','rizki@example.com','08123456789','success','2025-11-20 09:26:23.707999','2025-11-20 09:26:23.707999',''),(16,2,4,500000,'credit_card','SAMPLE','4111111111111111','12/28','123','rizki@example.com','08123456789','pending','2025-11-20 09:36:30.157960','2025-11-20 09:36:30.157960',''),(17,2,4,500000,'credit_card','SAMPLE','4111111111111111','12/28','123','rizki@example.com','08123456789','success','2025-11-20 09:37:43.252464','2025-11-20 09:37:43.252464',''),(18,2,4,500000,'credit_card','SAMPLE','4111111111111111','12/28','123','rizki@example.com','08123456789','success','2025-11-20 09:39:33.972097','2025-11-20 09:39:33.972097',''),(19,2,4,500000,'credit_card','SAMPLE','4111111111111111','12/28','123','rizki@example.com','08123456789','success','2025-11-20 09:39:50.698608','2025-11-20 09:39:50.698608',''),(20,2,4,500000,'credit_card','SAMPLE','4111111111111111','12/28','123','rizki@example.com','08123456789','success','2025-11-20 09:44:00.901645','2025-11-20 09:44:00.901645',''),(21,2,4,500000,'credit_card','SAMPLE','4111111111111111','12/28','123','rizki@example.com','08123456789','success','2025-11-20 09:44:03.492553','2025-11-20 09:44:03.492553',''),(22,2,4,500000,'credit_card','SAMPLE','4111111111111111','12/28','123','rizki@example.com','08123456789','pending','2025-11-20 09:53:01.326172','2025-11-20 09:53:01.326172',''),(23,2,4,500000,'credit_card','SAMPLE','4111111111111111','12/28','123','rizki@example.com','08123456789','pending','2025-11-20 09:54:01.092011','2025-11-20 09:54:01.092011',''),(24,2,4,500000,'credit_card','SAMPLE','4111111111111111','12/28','123','rizki@example.com','08123456789','success','2025-11-20 10:17:05.055028','2025-11-20 10:17:05.055028',''),(25,2,4,500000,'credit_card','SAMPLE','4111111111111111','12/28','123','rizki@example.com','08123456789','success','2025-11-21 02:33:20.648691','2025-11-21 02:33:20.648691',''),(26,2,3,100000,'credit_card','Rizki Muhamad','4111111111111111','12/26','123','rizki@example.com','08123456789','success','2025-11-24 08:01:37.299972','2025-11-24 08:01:37.299972','TRX-1763971297290'),(27,2,3,100000,'credit_card','Rizki Muhamad','4111111111111111','12/26','123','rizki@example.com','08123456789','success','2025-11-24 08:04:39.944083','2025-11-24 08:04:39.944083','TRX-1763971479921'),(28,2,3,100000,'credit_card','Rizki Muhamad','4111111111111111','12/26','123','rizki@example.com','08123456789','success','2025-11-24 08:41:39.409935','2025-11-24 08:41:39.409935','TRX-1763973699400'),(29,2,3,100000,'credit_card','Rizki Muhamad','4111111111111111','12/26','123','rizki@example.com','08123456789','success','2025-11-24 09:21:44.619173','2025-11-24 09:21:44.619173','TRX-1763976104579'),(30,2,3,100000,'credit_card','Rizki Muhamad','4111111111111111','12/26','123','rizki@example.com','08123456789','success','2025-11-24 09:22:52.794418','2025-11-24 09:22:52.794418','TRX-1763976172790'),(31,2,3,100000,'credit_card','Rizki Muhamad','4111111111111111','12/26','123','rizki@example.com','08123456789','success','2025-11-24 09:23:43.289977','2025-11-24 09:23:43.289977','TRX-1763976223261'),(32,2,3,100000,'credit_card','Rizki Muhamad','4111111111111111','12/26','123','rizki@example.com','08123456789','success','2025-11-24 09:23:43.417242','2025-11-24 09:23:43.417242','TRX-1763976223413'),(33,2,3,100000,'credit_card','Rizki Muhamad','4111111111111111','12/26','123','rizki@example.com','08123456789','success','2025-11-24 09:23:43.510881','2025-11-24 09:23:43.510881','TRX-1763976223508'),(34,2,3,100000,'credit_card','Rizki Muhamad','4111111111111111','12/26','123','rizki@example.com','08123456789','success','2025-11-24 09:23:43.730115','2025-11-24 09:23:43.730115','TRX-1763976223727'),(35,2,4,500000,'credit_card','Rizki Muhamad','4111111111111111','12/26','123','rizki@example.com','08123456789','success','2025-11-24 09:24:35.023671','2025-11-24 09:24:35.023671','TRX-1763976275019'),(36,2,4,500000,'credit_card','Rizki Muhamad','4111111111111111','12/26','123','rizki@example.com','08123456789','success','2025-11-24 09:27:13.540398','2025-11-24 09:27:13.540398','TRX-1763976433518'),(37,2,5,100000,'credit_card','Rizki Muhamad','4111111111111111','12/26','123','rizki@example.com','08123456789','success','2025-11-24 09:28:55.435375','2025-11-24 09:28:55.435375','TRX-1763976535431'),(38,2,5,100000,'credit_card','Rizki Muhamad','4111111111111111','12/26','123','rizki@example.com','08123456789','success','2025-11-24 09:32:55.265163','2025-11-24 09:32:55.265163','TRX-1763976775240'),(39,2,4,500000,'credit_card','Rizki Muhamad','4111111111111111','12/26','123','rizki@example.com','08123456789','success','2025-11-24 09:34:22.379673','2025-11-24 09:34:22.379673','TRX-1763976862376'),(40,2,4,500000,'credit_card','Rizki Muhamad','4111111111111111','12/26','123','rizki@example.com','08123456789','success','2025-11-24 09:36:21.255097','2025-11-24 09:36:21.255097','TRX-1763976981236'),(41,2,4,500000,'credit_card','Rizki Muhamad','4111111111111111','12/26','123','rizki@example.com','08123456789','success','2025-11-24 09:48:31.366394','2025-11-24 09:48:31.366394','TRX-1763977711307'),(42,2,4,500000,'credit_card','Rizki Muhamad','4111111111111111','12/26','123','rizki@example.com','08123456789','success','2025-11-24 09:54:03.664318','2025-11-24 09:54:03.664318','TRX-1763978043607'),(43,2,4,500000,'credit_card','Rizki Muhamad','4111111111111111','12/26','123','rizki@example.com','08123456789','success','2025-11-24 09:55:54.213439','2025-11-24 09:55:54.213439','TRX-1763978154099'),(44,2,4,500000,'credit_card','Rizki Muhamad','4111111111111111','12/26','123','rizki@example.com','08123456789','success','2025-11-24 09:56:18.553703','2025-11-24 09:56:18.553703','TRX-1763978178707'),(45,2,4,500000,'credit_card','Rizki Muhamad','4111111111111111','12/26','123','rizki@example.com','08123456789','success','2025-11-24 09:56:54.696616','2025-11-24 09:56:54.696616','TRX-1763978214048'),(46,2,4,500000,'credit_card','Rizki Muhamad','4111111111111111','12/26','123','rizki@example.com','08123456789','success','2025-11-24 09:57:30.488065','2025-11-24 09:57:30.488065','TRX-1763978250467'),(47,2,4,500000,'credit_card','Rizki Muhamad','4111111111111111','12/26','123','rizki@example.com','08123456789','success','2025-11-24 09:57:53.520731','2025-11-24 09:57:53.520731','TRX-1763978273668'),(48,2,4,500000,'credit_card','Rizki Muhamad','4111111111111111','12/26','123','rizki@example.com','08123456789','success','2025-11-24 10:06:31.807308','2025-11-24 10:06:31.807308','TRX-1763978791818'),(49,2,4,500000,'credit_card','Rizki Muhamad','4111111111111111','12/26','123','rizki@example.com','08123456789','success','2025-11-24 10:06:35.859651','2025-11-24 10:06:35.859651','TRX-1763978795940'),(50,2,4,500000,'credit_card','Rizki Muhamad','4111111111111111','12/26','123','rizki@example.com','08123456789','success','2025-11-24 10:08:11.544965','2025-11-24 10:08:11.544965','TRX-1763978891493'),(51,2,4,500000,'credit_card','Rizki Muhamad','4111111111111111','12/26','123','rizki@example.com','08123456789','success','2025-11-24 10:08:13.014154','2025-11-24 10:08:13.014154','TRX-1763978893046'),(52,2,4,500000,'credit_card','Rizki Muhamad','4111111111111111','12/26','123','rizki@example.com','08123456789','success','2025-11-24 10:08:14.303841','2025-11-24 10:08:14.303841','TRX-1763978894329'),(53,2,4,500000,'credit_card','Rizki Muhamad','4111111111111111','12/26','123','rizki@example.com','08123456789','success','2025-11-24 10:08:15.523362','2025-11-24 10:08:15.523362','TRX-1763978895541'),(54,2,4,500000,'credit_card','Rizki Muhamad','4111111111111111','12/26','123','rizki@example.com','08123456789','success','2025-11-24 10:08:17.597289','2025-11-24 10:08:17.597289','TRX-1763978897598'),(55,2,4,500000,'credit_card','Rizki Muhamad','4111111111111111','12/26','123','rizki@example.com','08123456789','success','2025-11-24 10:08:18.490838','2025-11-24 10:08:18.490838','TRX-1763978898485'),(56,2,4,500000,'credit_card','Rizki Muhamad','4111111111111111','12/26','123','rizki@example.com','08123456789','success','2025-11-24 10:08:19.484851','2025-11-24 10:08:19.484851','TRX-1763978899471'),(57,2,4,500000,'credit_card','Rizki Muhamad','4111111111111111','12/26','123','rizki@example.com','08123456789','success','2025-11-24 10:08:20.424502','2025-11-24 10:08:20.424502','TRX-1763978900403'),(58,2,4,500000,'credit_card','Rizki Muhamad','4111111111111111','12/26','123','rizki@example.com','08123456789','success','2025-11-24 10:08:21.301979','2025-11-24 10:08:21.301979','TRX-1763978901272'),(59,2,4,500000,'credit_card','Rizki Muhamad','4111111111111111','12/26','123','rizki@example.com','08123456789','success','2025-11-24 10:08:21.970023','2025-11-24 10:08:21.970023','TRX-1763978901934'),(60,2,4,500000,'credit_card','Rizki Muhamad','4111111111111111','12/26','123','rizki@example.com','08123456789','success','2025-11-24 10:27:17.329946','2025-11-24 10:27:17.329946','TRX-1763980037191'),(61,2,4,500000,'credit_card','Rizki Muhamad','4111111111111111','12/26','123','rizki@example.com','08123456789','success','2025-11-24 10:27:29.605613','2025-11-24 10:27:29.605613','TRX-1763980049647'),(62,2,4,500000,'credit_card','Rizki Muhamad','4111111111111111','12/26','123','rizki@example.com','08123456789','success','2025-11-24 10:27:30.601693','2025-11-24 10:27:30.601693','TRX-1763980050661'),(63,2,4,500000,'credit_card','Rizki Muhamad','4111111111111111','12/26','123','rizki@example.com','08123456789','success','2025-11-24 10:30:18.509631','2025-11-24 10:30:18.509631','TRX-1763980217463'),(64,2,4,500000,'credit_card','Rizki Muhamad','4111111111111111','12/26','123','rizki@example.com','08123456789','success','2025-11-24 10:30:44.937389','2025-11-24 10:30:44.937389','TRX-1763980244854'),(65,2,4,500000,'credit_card','Rizki Muhamad','4111111111111111','12/26','123','rizki@example.com','08123456789','success','2025-11-24 10:31:57.347987','2025-11-24 10:31:57.347987','TRX-1763980317328'),(66,2,4,500000,'credit_card','Rizki Muhamad','4111111111111111','12/26','123','rizki@example.com','08123456789','success','2025-11-24 10:31:58.168621','2025-11-24 10:31:58.168621','TRX-1763980318166'),(67,2,4,500000,'credit_card','Rizki Muhamad','4111111111111111','12/26','123','rizki@example.com','08123456789','success','2025-11-24 10:36:47.817935','2025-11-24 10:36:47.817935','TRX-1763980607810'),(68,2,4,500000,'credit_card','Rizki Muhamad','4111111111111111','12/26','123','rizki@example.com','08123456789','success','2025-11-24 10:37:09.650378','2025-11-24 10:37:09.650378','TRX-1763980629710');
/*!40000 ALTER TABLE `payments` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `users`
--

DROP TABLE IF EXISTS `users`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `users` (
  `id` int NOT NULL AUTO_INCREMENT,
  `name` varchar(255) DEFAULT NULL,
  `username` varchar(255) DEFAULT NULL,
  `password` varchar(255) NOT NULL,
  `created_at` timestamp(6) NOT NULL DEFAULT CURRENT_TIMESTAMP(6),
  `updated_at` timestamp(6) NOT NULL DEFAULT CURRENT_TIMESTAMP(6) ON UPDATE CURRENT_TIMESTAMP(6),
  `deleted_at` timestamp(6) NULL DEFAULT NULL,
  `role` enum('admin','user') NOT NULL DEFAULT 'user',
  `is_active` tinyint NOT NULL DEFAULT '1',
  `email` varchar(255) DEFAULT NULL,
  `total_credit` int NOT NULL DEFAULT '0',
  PRIMARY KEY (`id`)
) ENGINE=InnoDB AUTO_INCREMENT=8 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `users`
--

LOCK TABLES `users` WRITE;
/*!40000 ALTER TABLE `users` DISABLE KEYS */;
INSERT INTO `users` VALUES (2,'Rizki Muhammad','admin','$2b$10$LVWmb3En7Nx9pVsYnfzbMu00OHA0gYtgLl8zK43E/pGz8IIIDNB9O','2025-11-10 07:55:33.772101','2025-11-24 08:04:39.000000',NULL,'admin',1,'rizki2@gmail.com',20),(3,NULL,'rizki','$2b$10$JH43DUEB6UwIgrHOPXQmaOUuXbRmX.akaXC2yyRTaqOH9468CaEY.','2025-11-18 03:25:25.246464','2025-11-18 03:25:25.246464',NULL,'user',1,NULL,0),(4,NULL,NULL,'$2b$10$OPpYNKRizBmit9Pa7ZEZhuGl9gAbAVS4uqrW2.hel/Ir999YnxS8O','2025-11-18 03:25:40.995881','2025-11-18 03:25:40.995881',NULL,'user',1,'rizki@gmail.com',0),(5,NULL,'','$2b$10$fBVs4VJ8SQbQ4bBNn345x.0x9KZONCPik25w0ho9ZslA8LQbwAowa','2025-11-18 03:38:31.979859','2025-11-18 03:38:31.979859',NULL,'user',1,'rizki@gmail..com',0),(6,NULL,'user1','$2b$10$fkIytOCm4ymgSbiDcGVgBur8rcX7GvDfqr4NvxTFcp4hfuLy6.adu','2025-11-18 03:39:20.045582','2025-11-18 03:39:20.045582',NULL,'user',1,'',0),(7,NULL,'RIZKI000','$2b$10$sa.z9SYyd8XWPLbtt8pfUOPuGz0nYSdY4lRRPmJQadkCmmjyoDN1i','2025-11-18 04:02:26.260786','2025-11-18 04:02:26.260786',NULL,'user',1,'',0);
/*!40000 ALTER TABLE `users` ENABLE KEYS */;
UNLOCK TABLES;
/*!40103 SET TIME_ZONE=@OLD_TIME_ZONE */;

/*!40101 SET SQL_MODE=@OLD_SQL_MODE */;
/*!40014 SET FOREIGN_KEY_CHECKS=@OLD_FOREIGN_KEY_CHECKS */;
/*!40014 SET UNIQUE_CHECKS=@OLD_UNIQUE_CHECKS */;
/*!40101 SET CHARACTER_SET_CLIENT=@OLD_CHARACTER_SET_CLIENT */;
/*!40101 SET CHARACTER_SET_RESULTS=@OLD_CHARACTER_SET_RESULTS */;
/*!40101 SET COLLATION_CONNECTION=@OLD_COLLATION_CONNECTION */;
/*!40111 SET SQL_NOTES=@OLD_SQL_NOTES */;

-- Dump completed on 2025-11-24 21:19:49
