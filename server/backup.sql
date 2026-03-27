-- MySQL dump 10.13  Distrib 8.0.44, for Win64 (x86_64)
--
-- Host: localhost    Database: translation_system
-- ------------------------------------------------------
-- Server version	8.0.44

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
-- Table structure for table `dialects`
--

DROP TABLE IF EXISTS `dialects`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `dialects` (
  `id` int unsigned NOT NULL AUTO_INCREMENT,
  `language_id` int unsigned NOT NULL,
  `name` varchar(100) NOT NULL,
  `code` varchar(20) DEFAULT NULL,
  `region` varchar(100) DEFAULT NULL,
  `slang_level` varchar(20) DEFAULT 'standard',
  `vocabulary_map` json DEFAULT NULL,
  `phrase_map` json DEFAULT NULL,
  `phonetic_map` json DEFAULT NULL,
  `grammar_rules` json DEFAULT NULL,
  PRIMARY KEY (`id`),
  KEY `fk_dialect_language` (`language_id`),
  CONSTRAINT `fk_dialect_language` FOREIGN KEY (`language_id`) REFERENCES `languages` (`id`) ON DELETE CASCADE ON UPDATE CASCADE
) ENGINE=InnoDB AUTO_INCREMENT=89 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `dialects`
--

LOCK TABLES `dialects` WRITE;
/*!40000 ALTER TABLE `dialects` DISABLE KEYS */;
INSERT INTO `dialects` VALUES (1,1,'American English','en-US','United States','standard',NULL,NULL,NULL,NULL),(2,1,'British English','en-GB','United Kingdom','standard',NULL,NULL,NULL,NULL),(3,2,'Chennai Tamil','ta-IN-CH','Tamil Nadu','standard',NULL,NULL,NULL,NULL),(4,3,'Standard Hindi','hi-IN','India','standard',NULL,NULL,NULL,NULL),(5,4,'Modern Standard Arabic','ar-SA','Middle East','standard',NULL,NULL,NULL,NULL),(6,5,'Mexican Spanish','es-MX','Mexico','standard',NULL,NULL,NULL,NULL),(13,6,'Metropolitan French','fr-FR','France','standard',NULL,NULL,NULL,NULL),(14,6,'Canadian French','fr-CA','Quebec, Canada','standard',NULL,NULL,NULL,NULL),(15,6,'Belgian French','fr-BE','Belgium','standard',NULL,NULL,NULL,NULL),(16,7,'Standard German','de-DE','Germany','standard',NULL,NULL,NULL,NULL),(17,7,'Austrian German','de-AT','Austria','standard',NULL,NULL,NULL,NULL),(18,7,'Swiss German','de-CH','Switzerland','standard',NULL,NULL,NULL,NULL),(19,8,'Standard Japanese','ja-JP','Tokyo, Japan','standard',NULL,NULL,NULL,NULL),(20,8,'Kansai Japanese','ja-KS','Osaka, Japan','standard',NULL,NULL,NULL,NULL),(21,9,'Mandarin','zh-CN','Mainland China','standard',NULL,NULL,NULL,NULL),(22,9,'Cantonese','zh-HK','Hong Kong','standard',NULL,NULL,NULL,NULL),(23,9,'Taiwanese Mandarin','zh-TW','Taiwan','standard',NULL,NULL,NULL,NULL),(24,10,'European Portuguese','pt-PT','Portugal','standard',NULL,NULL,NULL,NULL),(25,10,'Brazilian Portuguese','pt-BR','Brazil','standard',NULL,NULL,NULL,NULL),(26,11,'Standard Russian','ru-RU','Russia','standard',NULL,NULL,NULL,NULL),(27,11,'Ukrainian Russian','ru-UA','Ukraine','standard',NULL,NULL,NULL,NULL),(28,12,'Standard Korean','ko-KR','Seoul, South Korea','standard',NULL,NULL,NULL,NULL),(29,12,'Busan Korean','ko-BS','Busan, South Korea','standard',NULL,NULL,NULL,NULL),(30,13,'Standard Italian','it-IT','Italy','standard',NULL,NULL,NULL,NULL),(31,13,'Sicilian Italian','it-SI','Sicily, Italy','standard',NULL,NULL,NULL,NULL),(32,14,'Standard Dutch','nl-NL','Netherlands','standard',NULL,NULL,NULL,NULL),(33,14,'Belgian Dutch','nl-BE','Belgium','standard',NULL,NULL,NULL,NULL),(34,15,'Standard Turkish','tr-TR','Turkey','standard',NULL,NULL,NULL,NULL),(35,15,'Istanbul Turkish','tr-IS','Istanbul, Turkey','standard',NULL,NULL,NULL,NULL),(36,16,'Northern Vietnamese','vi-HN','Hanoi, Vietnam','standard',NULL,NULL,NULL,NULL),(37,16,'Southern Vietnamese','vi-HCM','Ho Chi Minh City, Vietnam','standard',NULL,NULL,NULL,NULL),(38,17,'Standard Thai','th-BK','Bangkok, Thailand','standard',NULL,NULL,NULL,NULL),(39,17,'Northern Thai','th-CM','Chiang Mai, Thailand','standard',NULL,NULL,NULL,NULL),(40,18,'Standard Greek','el-GR','Greece','standard',NULL,NULL,NULL,NULL),(41,18,'Cypriot Greek','el-CY','Cyprus','standard',NULL,NULL,NULL,NULL),(42,19,'Standard Polish','pl-PL','Poland','standard',NULL,NULL,NULL,NULL),(43,19,'Silesian Polish','pl-SL','Silesia, Poland','standard',NULL,NULL,NULL,NULL),(44,20,'Standard Swedish','sv-SE','Sweden','standard',NULL,NULL,NULL,NULL),(45,20,'Finnish Swedish','sv-FI','Finland','standard',NULL,NULL,NULL,NULL),(46,21,'West Bengal Bengali','bn-IN','West Bengal, India','standard',NULL,NULL,NULL,NULL),(47,21,'Bangladeshi Bengali','bn-BD','Bangladesh','standard',NULL,NULL,NULL,NULL),(48,22,'Pakistani Urdu','ur-PK','Pakistan','standard',NULL,NULL,NULL,NULL),(49,22,'Indian Urdu','ur-IN','India','standard',NULL,NULL,NULL,NULL),(50,23,'Indian Punjabi','pa-IN','Punjab, India','standard',NULL,NULL,NULL,NULL),(51,23,'Pakistani Punjabi','pa-PK','Punjab, Pakistan','standard',NULL,NULL,NULL,NULL),(52,24,'Standard Marathi','mr-IN','Maharashtra, India','standard',NULL,NULL,NULL,NULL),(53,24,'Mumbai Marathi','mr-MU','Mumbai, India','standard',NULL,NULL,NULL,NULL),(54,25,'Standard Telugu','te-AP','Andhra Pradesh, India','standard',NULL,NULL,NULL,NULL),(55,25,'Telangana Telugu','te-TL','Telangana, India','standard',NULL,NULL,NULL,NULL),(56,26,'Standard Kannada','kn-KA','Karnataka, India','standard',NULL,NULL,NULL,NULL),(57,26,'Bangalore Kannada','kn-BL','Bangalore, India','standard',NULL,NULL,NULL,NULL),(58,27,'Standard Malayalam','ml-KL','Kerala, India','standard',NULL,NULL,NULL,NULL),(59,27,'Malabar Malayalam','ml-MB','Northern Kerala, India','standard',NULL,NULL,NULL,NULL),(60,1,'Australian English','en-AU','Australia','standard',NULL,NULL,NULL,NULL),(61,1,'Canadian English','en-CA','Canada','standard',NULL,NULL,NULL,NULL),(62,1,'Indian English','en-IN','India','standard',NULL,NULL,NULL,NULL),(63,1,'Irish English','en-IE','Ireland','standard',NULL,NULL,NULL,NULL),(64,1,'Scottish English','en-SC','Scotland','standard',NULL,NULL,NULL,NULL),(65,5,'Castilian Spanish','es-ES','Spain','standard',NULL,NULL,NULL,NULL),(66,5,'Argentine Spanish','es-AR','Argentina','standard',NULL,NULL,NULL,NULL),(67,5,'Colombian Spanish','es-CO','Colombia','standard',NULL,NULL,NULL,NULL),(68,5,'Cuban Spanish','es-CU','Cuba','standard',NULL,NULL,NULL,NULL),(69,4,'Egyptian Arabic','ar-EG','Egypt','standard',NULL,NULL,NULL,NULL),(70,4,'Levantine Arabic','ar-LV','Syria/Lebanon','standard',NULL,NULL,NULL,NULL),(71,4,'Gulf Arabic','ar-GF','Gulf Countries','standard',NULL,NULL,NULL,NULL),(72,3,'Standard Hindi','hi-IN','India','standard',NULL,NULL,NULL,NULL),(73,3,'Mumbai Hindi','hi-MU','Mumbai, India','standard',NULL,NULL,NULL,NULL),(74,1,'American English','en-US','United States','standard','{\"hello\": {\"slang\": \"yo\", \"casual\": \"hey\", \"standard\": \"hello\"}, \"maths\": \"math\", \"colour\": \"color\", \"flavour\": \"flavor\", \"football\": {\"slang\": \"ball\", \"standard\": \"soccer\"}}','{\"how are you\": {\"slang\": \"what\'s up\", \"casual\": \"how\'s it going\", \"standard\": \"how are you\"}}',NULL,NULL),(75,1,'British English','en-GB','United Kingdom','standard','{\"math\": \"maths\", \"color\": \"colour\", \"hello\": {\"slang\": \"alright mate\", \"casual\": \"hi ya\", \"standard\": \"hello\"}, \"pants\": {\"slang\": \"kecks\", \"standard\": \"trousers\"}, \"flavor\": \"flavour\", \"friend\": {\"slang\": \"bruv\", \"casual\": \"mate\", \"standard\": \"friend\"}, \"soccer\": {\"slang\": \"footy\", \"standard\": \"football\"}}','{\"how are you\": {\"slang\": \"alright bruv\", \"casual\": \"you alright\", \"standard\": \"how are you\"}}',NULL,NULL),(76,1,'Australian English','en-AU','Australia','standard','{\"hello\": {\"slang\": \"g\'day mate\", \"casual\": \"g\'day\", \"standard\": \"hello\"}, \"friend\": {\"slang\": \"cobber\", \"casual\": \"mate\", \"standard\": \"friend\"}, \"barbecue\": {\"casual\": \"barbie\", \"standard\": \"barbecue\"}, \"afternoon\": {\"casual\": \"arvo\", \"standard\": \"afternoon\"}}',NULL,NULL,NULL),(77,1,'Indian English','en-IN','India','standard','{\"hello\": {\"casual\": \"hi yaar\", \"standard\": \"hello\"}, \"friend\": {\"slang\": \"bhai\", \"casual\": \"yaar\", \"standard\": \"friend\"}, \"brother\": {\"slang\": \"bro\", \"casual\": \"bhai\", \"standard\": \"brother\"}}',NULL,NULL,NULL),(78,2,'Chennai Tamil (Madras Bashai)','ta-IN-CHN','Chennai','standard','{\"good\": {\"slang\": \"gethu\", \"casual\": \"super\", \"standard\": \"nallathu\"}, \"hello\": {\"slang\": \"vanakkam da mapla\", \"casual\": \"hi\", \"standard\": \"vanakkam\"}, \"friend\": {\"slang\": \"mama\", \"casual\": \"machi\", \"standard\": \"nanba\"}, \"sister\": {\"slang\": \"pulla\", \"casual\": \"akka\", \"standard\": \"akkal\"}, \"brother\": {\"slang\": \"thalaivaa\", \"casual\": \"anna\", \"standard\": \"annan\"}, \"what\'s up\": {\"slang\": \"enna machi soldra\", \"casual\": \"enna pandra\", \"standard\": \"enna seygiraai\"}, \"how are you\": {\"slang\": \"eppadi machi irrukke\", \"casual\": \"eppadi irrukke\", \"standard\": \"eppadi irukkiraai\"}}','{\"what is happening\": {\"slang\": \"enna baa matteru\", \"casual\": \"enna nadakidhu\", \"standard\": \"enna nadakkaruthu\"}}',NULL,NULL),(79,2,'Madurai Tamil','ta-IN-MDU','Madurai','standard','{\"boy\": {\"slang\": \"podiya\", \"standard\": \"paiyan\"}, \"what\": {\"slang\": \"ennaaley\", \"casual\": \"ennanga\", \"standard\": \"enna\"}, \"father\": {\"slang\": \"ayya\", \"standard\": \"thinnai\"}, \"come here\": {\"slang\": \"ingale vaale\", \"casual\": \"inga vaa\", \"standard\": \"inge vaa\"}}',NULL,NULL,NULL),(80,2,'Kongu Tamil','ta-IN-KNG','Coimbatore','standard','{\"yes\": {\"slang\": \"aamungo\", \"standard\": \"aamam\"}, \"come\": {\"slang\": \"vaango\", \"standard\": \"vaa\"}, \"what\": {\"slang\": \"ennanga\", \"standard\": \"enna\"}}','{\"how are you\": {\"slang\": \"eppadi irukkeenganna\", \"standard\": \"eppadi irukkiraai\"}}',NULL,NULL),(81,2,'Sri Lankan Tamil','ta-LK','Sri Lanka','standard','{\"boy\": {\"slang\": \"podiya\", \"standard\": \"paiyan\"}, \"here\": {\"slang\": \"ingada\", \"standard\": \"inge\"}, \"what are you doing\": {\"slang\": \"enna seygiraai\", \"standard\": \"enna seigiraai\"}}',NULL,'{\"sh\": \"s\", \"zh\": \"l\"}',NULL),(82,5,'Mexican Spanish','es-MX','Mexico','standard','{\"cool\": {\"slang\": \"padre\", \"casual\": \"chido\", \"standard\": \"genial\"}, \"hello\": {\"slang\": \"qué pedo\", \"casual\": \"qué onda\", \"standard\": \"hola\"}, \"friend\": {\"slang\": \"güey\", \"casual\": \"cuate\", \"standard\": \"amigo\"}}','{\"what\'s up\": {\"slang\": \"qué tranza\", \"casual\": \"qué onda\", \"standard\": \"qué pasa\"}}',NULL,NULL),(83,5,'Castilian Spanish','es-ES','Spain','standard','{\"you\": {\"casual\": \"vosotros\", \"standard\": \"tú\"}, \"cool\": {\"slang\": \"molón\", \"casual\": \"guay\", \"standard\": \"bueno\"}, \"friend\": {\"slang\": \"tío\", \"casual\": \"colega\", \"standard\": \"amigo\"}}',NULL,'{\"ce \": \"the \", \"ci \": \"thi \"}',NULL),(84,5,'Argentine Spanish','es-AR','Argentina','standard','{\"you\": {\"slang\": \"vos\", \"standard\": \"tú\"}, \"cool\": {\"casual\": \"bárbaro\", \"standard\": \"bueno\"}, \"friend\": {\"slang\": \"che\", \"casual\": \"pibe\", \"standard\": \"amigo\"}}',NULL,'{\"ll\": \"sh\", \" y \": \" sh \"}',NULL),(85,3,'Standard Hindi','hi-IN','India','standard','{\"hello\": {\"casual\": \"kya haal hai\", \"standard\": \"namaste\"}, \"how are you\": {\"casual\": \"tum kaise ho\", \"standard\": \"aap kaise hain\"}}',NULL,NULL,NULL),(86,3,'Mumbai Hindi (Bambaiya)','hi-IN-MUM','Mumbai','standard','{\"yes\": {\"slang\": \"bole toh\", \"standard\": \"haan\"}, \"what\": {\"slang\": \"kai ko\", \"standard\": \"kya\"}, \"hello\": {\"slang\": \"kya bolti public\", \"casual\": \"kya bolta\", \"standard\": \"namaste\"}, \"money\": {\"slang\": \"rokhda\", \"standard\": \"paisa\"}, \"friend\": {\"slang\": \"bhidu\", \"standard\": \"dost\"}}','{\"how are you\": {\"slang\": \"kya bidu kaisi udan\", \"standard\": \"aap kaise hain\"}}',NULL,NULL),(87,6,'Metropolitan French','fr-FR','France','standard','{\"man\": {\"slang\": \"mec\", \"standard\": \"homme\"}, \"hello\": {\"casual\": \"salut\", \"standard\": \"bonjour\"}, \"woman\": {\"slang\": \"meuf\", \"standard\": \"femme\"}, \"friend\": {\"slang\": \"muf\", \"casual\": \"pote\", \"standard\": \"ami\"}}',NULL,NULL,NULL),(88,6,'Canadian French','fr-CA','Quebec','standard','{\"hello\": {\"casual\": \"allo\", \"standard\": \"bonjour\"}, \"friend\": {\"casual\": \"chum\", \"standard\": \"ami\"}, \"girlfriend\": {\"casual\": \"blonde\", \"standard\": \"petite amie\"}}',NULL,NULL,NULL);
/*!40000 ALTER TABLE `dialects` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `languages`
--

DROP TABLE IF EXISTS `languages`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `languages` (
  `id` int unsigned NOT NULL AUTO_INCREMENT,
  `name` varchar(100) NOT NULL,
  `native_name` varchar(100) DEFAULT NULL,
  `iso_code` varchar(10) NOT NULL,
  `script` varchar(50) DEFAULT NULL,
  `direction` enum('LTR','RTL') DEFAULT 'LTR',
  `created_at` timestamp NULL DEFAULT CURRENT_TIMESTAMP,
  `region` varchar(100) DEFAULT NULL,
  PRIMARY KEY (`id`),
  UNIQUE KEY `iso_code` (`iso_code`)
) ENGINE=InnoDB AUTO_INCREMENT=150 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `languages`
--

LOCK TABLES `languages` WRITE;
/*!40000 ALTER TABLE `languages` DISABLE KEYS */;
INSERT INTO `languages` VALUES (1,'English',NULL,'en','Latin','LTR','2026-02-25 14:57:25',NULL),(2,'Tamil',NULL,'ta','Tamil','LTR','2026-02-25 14:57:25',NULL),(3,'Hindi',NULL,'hi','Devanagari','LTR','2026-02-25 14:57:25',NULL),(4,'Arabic',NULL,'ar','Arabic','RTL','2026-02-25 14:57:25',NULL),(5,'Spanish',NULL,'es','Latin','LTR','2026-02-25 14:57:25',NULL),(6,'French',NULL,'fr','Latin','LTR','2026-02-27 15:35:19',NULL),(7,'German',NULL,'de','Latin','LTR','2026-02-27 15:35:19',NULL),(8,'Japanese',NULL,'ja','Japanese','LTR','2026-02-27 15:35:19',NULL),(9,'Chinese',NULL,'zh','Chinese','LTR','2026-02-27 15:35:19',NULL),(10,'Portuguese',NULL,'pt','Latin','LTR','2026-02-27 15:35:19',NULL),(11,'Russian',NULL,'ru','Cyrillic','LTR','2026-02-27 15:35:19',NULL),(12,'Korean',NULL,'ko','Korean','LTR','2026-02-27 15:35:19',NULL),(13,'Italian',NULL,'it','Latin','LTR','2026-02-27 15:35:19',NULL),(14,'Dutch',NULL,'nl','Latin','LTR','2026-02-27 15:35:19',NULL),(15,'Turkish',NULL,'tr','Latin','LTR','2026-02-27 15:35:19',NULL),(16,'Vietnamese',NULL,'vi','Latin','LTR','2026-02-27 15:35:19',NULL),(17,'Thai',NULL,'th','Thai','LTR','2026-02-27 15:35:19',NULL),(18,'Greek',NULL,'el','Greek','LTR','2026-02-27 15:35:19',NULL),(19,'Polish',NULL,'pl','Latin','LTR','2026-02-27 15:35:19',NULL),(20,'Swedish',NULL,'sv','Latin','LTR','2026-02-27 15:35:19',NULL),(21,'Bengali',NULL,'bn','Bengali','LTR','2026-02-27 15:35:19',NULL),(22,'Urdu',NULL,'ur','Arabic','RTL','2026-02-27 15:35:19',NULL),(23,'Punjabi',NULL,'pa','Gurmukhi','LTR','2026-02-27 15:35:19',NULL),(24,'Marathi',NULL,'mr','Devanagari','LTR','2026-02-27 15:35:19',NULL),(25,'Telugu',NULL,'te','Telugu','LTR','2026-02-27 15:35:19',NULL),(26,'Kannada',NULL,'kn','Kannada','LTR','2026-02-27 15:35:19',NULL),(27,'Malayalam',NULL,'ml','Malayalam','LTR','2026-02-27 15:35:19',NULL),(70,'Hebrew','עברית','he','Hebrew','RTL','2026-02-28 16:42:15','Israel'),(71,'Danish','Dansk','da','Latin','LTR','2026-02-28 16:42:15','Denmark'),(72,'Finnish','Suomi','fi','Latin','LTR','2026-02-28 16:42:15','Finland'),(73,'Norwegian','Norsk','no','Latin','LTR','2026-02-28 16:42:15','Norway'),(74,'Hungarian','Magyar','hu','Latin','LTR','2026-02-28 16:42:15','Hungary'),(75,'Czech','Čeština','cs','Latin','LTR','2026-02-28 16:42:15','Czech Republic'),(76,'Romanian','Română','ro','Latin','LTR','2026-02-28 16:42:15','Romania'),(77,'Bulgarian','Български','bg','Cyrillic','LTR','2026-02-28 16:42:15','Bulgaria'),(78,'Ukrainian','Українська','uk','Cyrillic','LTR','2026-02-28 16:42:15','Ukraine'),(79,'Croatian','Hrvatski','hr','Latin','LTR','2026-02-28 16:42:15','Croatia'),(80,'Serbian','Српски','sr','Cyrillic/Latin','LTR','2026-02-28 16:42:15','Serbia'),(81,'Slovak','Slovenčina','sk','Latin','LTR','2026-02-28 16:42:15','Slovakia'),(82,'Slovenian','Slovenščina','sl','Latin','LTR','2026-02-28 16:42:15','Slovenia'),(83,'Estonian','Eesti','et','Latin','LTR','2026-02-28 16:42:15','Estonia'),(84,'Latvian','Latviešu','lv','Latin','LTR','2026-02-28 16:42:15','Latvia'),(85,'Lithuanian','Lietuvių','lt','Latin','LTR','2026-02-28 16:42:15','Lithuania'),(86,'Indonesian','Bahasa Indonesia','id','Latin','LTR','2026-02-28 16:42:15','Indonesia'),(87,'Malay','Bahasa Melayu','ms','Latin','LTR','2026-02-28 16:42:15','Malaysia'),(88,'Persian','فارسی','fa','Arabic','RTL','2026-02-28 16:42:15','Iran'),(91,'Gujarati','ગુજરાતી','gu','Gujarati','LTR','2026-02-28 16:42:15','India'),(97,'Swahili','Kiswahili','sw','Latin','LTR','2026-02-28 16:42:15','East Africa'),(98,'Amharic','አማርኛ','am','Ge\'ez','LTR','2026-02-28 16:42:15','Ethiopia'),(99,'Tagalog','Tagalog','tl','Latin','LTR','2026-02-28 16:42:15','Philippines');
/*!40000 ALTER TABLE `languages` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `translation_logs`
--

DROP TABLE IF EXISTS `translation_logs`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `translation_logs` (
  `id` int unsigned NOT NULL AUTO_INCREMENT,
  `user_id` int unsigned DEFAULT NULL,
  `language_id` int unsigned NOT NULL,
  `source_text` text NOT NULL,
  `translated_text` text NOT NULL,
  `created_at` timestamp NULL DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY (`id`),
  KEY `fk_translation_user` (`user_id`),
  KEY `fk_translation_language` (`language_id`),
  CONSTRAINT `fk_translation_language` FOREIGN KEY (`language_id`) REFERENCES `languages` (`id`) ON DELETE CASCADE ON UPDATE CASCADE,
  CONSTRAINT `fk_translation_user` FOREIGN KEY (`user_id`) REFERENCES `users` (`id`) ON DELETE SET NULL ON UPDATE CASCADE
) ENGINE=InnoDB AUTO_INCREMENT=103 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `translation_logs`
--

LOCK TABLES `translation_logs` WRITE;
/*!40000 ALTER TABLE `translation_logs` DISABLE KEYS */;
INSERT INTO `translation_logs` VALUES (1,NULL,1,'hello everyone how are you doing','hello everyone how are you doing','2026-02-26 17:49:45'),(2,NULL,2,'hello everyone how are you doing','hello everyone how are you doing','2026-02-26 17:49:53'),(3,NULL,2,'hello everyone how are you doing','hello everyone how are you doing','2026-02-26 17:49:54'),(4,NULL,2,'hello everyone how are you doing','hello everyone how are you doing','2026-02-26 17:49:55'),(5,NULL,2,'hello everyone how are you doing','hello everyone how are you doing','2026-02-26 17:49:55'),(6,NULL,2,'hello everyone how are you doing','hello everyone how are you doing','2026-02-26 17:49:56'),(7,NULL,2,'good morning everyone','good morning everyone','2026-02-26 17:50:29'),(8,NULL,2,'good morning everyone','good morning everyone','2026-02-26 17:53:45'),(9,NULL,2,'good morning everyone','good morning everyone','2026-02-26 17:53:46'),(10,NULL,3,'good morning everyone','good morning everyone','2026-02-26 17:54:09'),(11,NULL,3,'good morning everyone','good morning everyone','2026-02-26 17:54:10'),(12,NULL,3,'good morning everyone','good morning everyone','2026-02-26 17:54:10'),(13,NULL,3,'good morning everyone','good morning everyone','2026-02-26 17:54:11'),(14,NULL,2,'good morning everyone','good morning everyone','2026-02-26 17:58:37'),(15,NULL,2,'hello friends','hello friends','2026-02-26 18:00:43'),(16,NULL,2,'hello friends','vanakkam friends','2026-02-26 18:03:50'),(17,NULL,2,'hello friend','vanakkam nanbaa','2026-02-26 18:05:46'),(18,NULL,2,'hello friends','vanakkam friends','2026-02-26 18:07:00'),(19,NULL,2,'hello friends','vanakkam friends','2026-02-26 18:07:02'),(20,NULL,1,'Vanakkam nanbarkal','Vanakkam nanbarkal','2026-02-26 18:07:19'),(21,NULL,1,'vanakkam nanbarkal','vanakkam nanbarkal','2026-02-26 18:08:02'),(22,NULL,1,'vanakkam nanbarkal','vanakkam nanbarkal','2026-02-26 18:08:03'),(23,NULL,1,'vanakkam nanbarkal','vanakkam nanbarkal','2026-02-26 18:08:03'),(24,NULL,1,'vanakkam nanbarkal','vanakkam nanbarkal','2026-02-26 18:08:03'),(25,NULL,1,'vanakkam nanbarkal','vanakkam nanbarkal','2026-02-26 18:08:03'),(26,NULL,1,'vanakkam nanbarkal','vanakkam nanbarkal','2026-02-26 18:08:05'),(27,NULL,1,'vanakkam nanbarkal','vanakkam nanbarkal','2026-02-26 18:08:05'),(28,NULL,1,'vanakkam nanbarkal','vanakkam nanbarkal','2026-02-26 18:08:05'),(29,NULL,1,'vanakkam nanbarkal','vanakkam nanbarkal','2026-02-26 18:08:06'),(30,NULL,1,'vanakkam nanbarkal','vanakkam nanbarkal','2026-02-26 18:08:06'),(31,NULL,1,'hello friend, take the elevator to my apartment','hiya mate, take the lift to my flat','2026-02-26 18:10:34'),(32,NULL,2,'hello everyone how are you doing ','vanakkam everyone eppadi irukkinga doing ','2026-02-26 18:13:43'),(33,NULL,2,'hello everyone how are you doing ','அனைவருக்கும் வணக்கம், நீங்கள் எப்படி இருக்கிறீர்கள்?','2026-02-27 15:26:31'),(34,NULL,5,'hello everyone how are you doing ','hola a todos, ¿cómo les va? ','2026-02-27 15:27:20'),(35,NULL,2,'Hiya everyone how you doing ..!!','அனைவருக்கும் வணக்கம்..!!','2026-02-27 15:37:54'),(36,NULL,2,'Hiya everyone\nhow you doing ..!!','அனைவருக்கும் வணக்கம்\nஎப்படி இருக்கீங்க ..!!!','2026-02-27 15:38:35'),(37,NULL,2,'\'क\' से शुरू होने वाले हिंदी शब्द मुख्य ','\'क\' से शुरू होने वाले हिंदी शब्द मुख्य ','2026-02-27 15:39:51'),(38,NULL,1,'\'क\' से शुरू होने वाले हिंदी शब्द मुख्य ','Hindi Words Starting With \'A\' Main','2026-02-27 15:40:07'),(39,NULL,2,'\'क\' से शुरू होने वाले हिंदी शब्द मुख्य ','\'A\' மெயினில் தொடங்கும் இந்தி வார்த்தைகள்','2026-02-27 15:40:26'),(40,NULL,26,'hello nice to meet you all','ಹಲೋ, ನಿಮ್ಮೆಲ್ಲರನ್ನು ಭೇಟಿಯಾಗಲು ಸಂತೋಷವಾಗಿದೆ','2026-02-27 15:46:53'),(41,NULL,12,'hello ','제 이름은 Azlan입니다.','2026-02-27 16:37:54'),(42,NULL,4,'hello ','-مرحباً .','2026-02-27 16:40:07'),(43,NULL,4,'hello ','-مرحباً .','2026-02-27 16:40:34'),(44,NULL,2,'hello ','ஒரு ஒத்திசைவான ஒருங்கிணைந்த வாக்கியத்தை உருவாக்குங்கள்','2026-02-27 16:43:11'),(45,NULL,2,'hello ','ஒரு ஒத்திசைவான ஒருங்கிணைந்த வாக்கியத்தை உருவாக்குங்கள்','2026-02-27 16:43:18'),(46,NULL,2,'hello ','ஒரு ஒத்திசைவான ஒருங்கிணைந்த வாக்கியத்தை உருவாக்குங்கள்','2026-02-27 16:43:36'),(47,NULL,2,'Hello','Nuvvu vishes cheppavuga andhuke same to you annanu','2026-02-27 16:43:43'),(48,NULL,2,'Hello everyone','அனைவருக்கும் வணக்கம்.','2026-02-27 16:43:55'),(49,NULL,3,'Hello everyone','','2026-02-27 16:45:27'),(50,NULL,3,'Hello everyone','','2026-02-27 16:45:30'),(51,NULL,3,'Hello everyone ','','2026-02-27 16:45:40'),(52,NULL,3,'Hello everyone ','','2026-02-27 16:45:42'),(53,NULL,13,'Hello everyone ','Ciao a tutti ','2026-02-27 16:45:51'),(54,NULL,13,'hello everyone ','Ciao a tutti ','2026-02-27 16:47:13'),(55,NULL,2,'hello everyone ','அனைவருக்கும் வணக்கம்.','2026-02-27 16:55:44'),(56,NULL,9,'hello everyone ','大家好！','2026-02-27 16:55:59'),(57,NULL,8,'hello everyone ','皆さんこんにちは。','2026-02-27 16:56:13'),(58,NULL,8,'hello everyone ','皆さんこんにちは。','2026-02-27 16:56:42'),(59,NULL,3,'hello everyone how are you doing','सभी को नमस्कार, आप sab कैसे हैं','2026-02-27 16:58:02'),(60,NULL,8,'hello ','baka ja nai yo','2026-02-27 17:03:34'),(61,NULL,8,'stupid','変態','2026-02-27 17:04:29'),(62,NULL,8,'stupid','変態','2026-02-27 17:04:40'),(63,NULL,8,'baka','baka dayo','2026-02-27 17:04:51'),(64,NULL,13,'hello balaji ','ciao balaji','2026-02-27 17:18:44'),(65,NULL,13,'hello balaji ','ciao balaji','2026-02-27 17:22:14'),(66,NULL,13,'hello balaji ','ciao balaji','2026-02-27 17:22:20'),(67,NULL,6,'hello','bonjour c\'est moi','2026-02-27 17:22:41'),(68,NULL,13,'hello everyone ','Ciao a tutti ','2026-02-27 17:27:49'),(69,NULL,1,'hello','hiya','2026-02-27 17:28:03'),(70,NULL,14,'hello ','hallo','2026-02-27 17:31:03'),(71,1,13,'hello ','ciao','2026-02-27 17:40:04'),(72,1,26,'hello good night','ಹಲೋ ಗುಡ್ ನೈಟ್','2026-02-27 17:46:29'),(73,1,7,'hello everyone welcome','hallo jeder willkommen','2026-02-28 13:34:30'),(74,1,8,'hello everyone how its going ','みなさん、こんにちは','2026-02-28 14:02:52'),(75,1,8,'hello good evening everyone ','みなさん、こんばんは','2026-02-28 14:10:32'),(76,1,8,'good evening how are you doing','こんばんはお元気ですか','2026-02-28 14:19:28'),(77,1,6,'Essential German words for beginners include common greetings like Hallo (Hello) and Tschüss (Bye),','Essential German words for beginners include common greetings like Bonjour (Hello) and Au revoir (Bye),','2026-02-28 14:19:49'),(78,1,3,'Essential German words for beginners include common greetings like Hallo (Hello) and Tschüss (Bye),','शुरुआती लोगों के लिए आवश्यक जर्मन शब्दों में नमस्ते और अलविदा जैसे आम अभिवादन शामिल हैं,','2026-02-28 14:19:57'),(79,1,3,'Essential German words for beginners include common greetings like Hallo (Hello) and Tschüss (Bye),','शुरुआती लोगों के लिए आवश्यक जर्मन शब्दों में नमस्ते और अलविदा जैसे आम अभिवादन शामिल हैं,','2026-02-28 14:20:31'),(80,1,12,'good evening how are you doing','안녕하세요. 잘 지내고 계신가요?','2026-02-28 14:30:54'),(81,1,2,'good evening how are you doing','குட் ஈவினிங்','2026-02-28 14:31:18'),(82,1,2,'good evening \nhow are you doing','மாலை வணக்கம் \nஎப்படி இருக்கீங்க?','2026-02-28 14:31:29'),(83,1,1,'Hello world','hiya world','2026-02-28 15:31:10'),(84,1,12,'im dhanya shree from tamil nadu','타밀나두에서 온 아임 단야 쉬리','2026-02-28 15:32:37'),(85,1,1,'Hello','Hello','2026-02-28 15:41:05'),(86,1,1,'Hello','hiya','2026-02-28 15:41:05'),(87,1,2,'Hello','Nuvvu vishes cheppavuga andhuke same to you annanu','2026-02-28 15:41:07'),(88,1,3,'Hello','delhi metro me apka swagat hai','2026-02-28 15:41:08'),(89,1,4,'Hello','[ترجمة المصطلح: marhaba]','2026-02-28 15:41:08'),(90,1,5,'Hello','Hola','2026-02-28 15:41:09'),(91,1,6,'Hello','Bonjour','2026-02-28 15:41:10'),(92,1,6,'Hello','Bonjour','2026-02-28 15:41:10'),(93,1,6,'Hello','Bonjour','2026-02-28 15:41:11'),(94,1,1,'Hola','Hola','2026-02-28 15:53:11'),(95,1,1,'Hola','Hola','2026-02-28 15:56:55'),(96,6,10,'welcome everyone to voxdial','dar as boas-vindas a todos ao voxdial','2026-02-28 16:22:09'),(97,6,2,'hello everyone welcome to voxdial','வணக்கம் அனைவரும் வோக்ஸ்டியலுக்கு வரவேற்கிறோம்','2026-02-28 16:48:04'),(98,6,2,'hello everyone welcome to voxdial','வணக்கம் அனைவரும் வோக்ஸ்டியலுக்கு வரவேற்கிறோம்','2026-02-28 16:48:15'),(99,6,2,'hello everyone welcome to voxdial','வணக்கம் அனைவரும் வோக்ஸ்டியலுக்கு வரவேற்கிறோம்','2026-02-28 16:48:26'),(100,6,2,'hello everyone welcome to voxdial','வணக்கம் அனைவரும் வோக்ஸ்டியலுக்கு வரவேற்கிறோம்','2026-02-28 16:48:39'),(101,6,14,'hello everyone ','Hallo iedereen ','2026-02-28 16:58:03'),(102,6,14,'hello everyone ','Hallo iedereen ','2026-02-28 16:58:15');
/*!40000 ALTER TABLE `translation_logs` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `users`
--

DROP TABLE IF EXISTS `users`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `users` (
  `id` int unsigned NOT NULL AUTO_INCREMENT,
  `name` varchar(100) DEFAULT NULL,
  `email` varchar(150) NOT NULL,
  `password_hash` varchar(255) NOT NULL,
  `role` enum('user','admin') DEFAULT 'user',
  `created_at` timestamp NULL DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY (`id`),
  UNIQUE KEY `email` (`email`)
) ENGINE=InnoDB AUTO_INCREMENT=7 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `users`
--

LOCK TABLES `users` WRITE;
/*!40000 ALTER TABLE `users` DISABLE KEYS */;
INSERT INTO `users` VALUES (1,'dhanya','dhanyashree2297@gmail.com','$2a$10$92IXUNpkjO0rOQ5byMi.Ye4oKoEa3Ro9llC/.og/at2.uheWG/igi','user','2026-02-25 14:43:30'),(2,'test1','test1@test.com','$2b$10$B8L.RagupCS47trzxb3CteN/4bcbCw1XPBLOEr0AmEMXGkhyhgtc2','user','2026-02-28 15:35:18'),(3,'test1','test1@gmail.com','$2b$10$yvMyXf/8B8cUNV4881/tWO1u6Uyqnm85C3pMEdm2Wm8QQHnjuOgIG','user','2026-02-28 15:58:59'),(4,'testuser_1772294457436','testuser_1772294457436@test.com','$2b$10$WKVPUKkK9MzLDqtSWWk.lOYXzsXmivwT2w3j9sk4der1nAVomkQVa','user','2026-02-28 16:00:57'),(5,'f_1772294505564','f_1772294505564@test.com','$2b$10$ajF4h/klHN8j64CrzHwTzOffCnf8r6mti.XdOzVUT8naTrq2Ed4IC','user','2026-02-28 16:01:45'),(6,'dhanya','dhanya123@gmail.com','$2b$10$dZX4gK0FOR2PPWXaQD4CNeRSaH9TsbjY.H7B.hqFNY0XFa2oToUYe','user','2026-02-28 16:21:39');
/*!40000 ALTER TABLE `users` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `voice_profiles`
--

DROP TABLE IF EXISTS `voice_profiles`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `voice_profiles` (
  `id` int unsigned NOT NULL AUTO_INCREMENT,
  `language_id` int unsigned NOT NULL,
  `dialect_id` int unsigned DEFAULT NULL,
  `provider` varchar(100) DEFAULT NULL,
  `voice_name` varchar(100) DEFAULT NULL,
  `gender` enum('male','female','neutral') DEFAULT NULL,
  `tone` enum('formal','informal','neutral') DEFAULT NULL,
  PRIMARY KEY (`id`),
  KEY `fk_voice_language` (`language_id`),
  KEY `fk_voice_dialect` (`dialect_id`),
  CONSTRAINT `fk_voice_dialect` FOREIGN KEY (`dialect_id`) REFERENCES `dialects` (`id`) ON DELETE SET NULL ON UPDATE CASCADE,
  CONSTRAINT `fk_voice_language` FOREIGN KEY (`language_id`) REFERENCES `languages` (`id`) ON DELETE CASCADE ON UPDATE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `voice_profiles`
--

LOCK TABLES `voice_profiles` WRITE;
/*!40000 ALTER TABLE `voice_profiles` DISABLE KEYS */;
/*!40000 ALTER TABLE `voice_profiles` ENABLE KEYS */;
UNLOCK TABLES;
/*!40103 SET TIME_ZONE=@OLD_TIME_ZONE */;

/*!40101 SET SQL_MODE=@OLD_SQL_MODE */;
/*!40014 SET FOREIGN_KEY_CHECKS=@OLD_FOREIGN_KEY_CHECKS */;
/*!40014 SET UNIQUE_CHECKS=@OLD_UNIQUE_CHECKS */;
/*!40101 SET CHARACTER_SET_CLIENT=@OLD_CHARACTER_SET_CLIENT */;
/*!40101 SET CHARACTER_SET_RESULTS=@OLD_CHARACTER_SET_RESULTS */;
/*!40101 SET COLLATION_CONNECTION=@OLD_COLLATION_CONNECTION */;
/*!40111 SET SQL_NOTES=@OLD_SQL_NOTES */;

-- Dump completed on 2026-03-01  0:25:36
