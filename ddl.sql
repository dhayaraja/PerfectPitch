SET SQL_MODE = "NO_AUTO_VALUE_ON_ZERO";
START TRANSACTION;
SET time_zone = "+00:00";

-- Perfect Pitch Database
-- Author: Ajinkya Gokule and Dhaya Rose
-- Group 83

-- Artists table
CREATE TABLE `Artists` (
  `artist_id` int(11) NOT NULL,
  `artist_name` varchar(50) NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb3 COLLATE=utf8mb3_general_ci;

-- Artists sample data
INSERT INTO `Artists` (`artist_id`, `artist_name`) VALUES
(1, 'Bruno Mars'),
(2, 'Taylor Swift'),
(3, 'Charlie Puth'),
(4, 'Benson Boon');


-- Genres table
CREATE TABLE `Genres` (
  `genre_id` int(11) NOT NULL,
  `genre_name` varchar(20) NOT NULL,
  `genre_description` varchar(50) NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb3 COLLATE=utf8mb3_general_ci;

-- Genres sample data
INSERT INTO `Genres` (`genre_id`, `genre_name`, `genre_description`) VALUES
(1, 'Pop', 'Catchy, popular hits'),
(2, 'RnB', 'Groovy, jazzy, rhythm and blues'),
(3, 'Rock', 'Upbeat, distorted');


-- Genres_has_Artists table
CREATE TABLE `Genres_has_Artists` (
  `genre_id` int(11) NOT NULL,
  `artist_id` int(11) NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb3 COLLATE=utf8mb3_general_ci;

-- Genres_has_Artists sample data
INSERT INTO `Genres_has_Artists` (`genre_id`, `artist_id`) VALUES
(1, 1),
(2, 1),
(1, 3),
(3, 2);


-- Genres_has_Songs table
CREATE TABLE `Genres_has_Songs` (
  `genre_id` int(11) NOT NULL,
  `song_id` int(11) NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb3 COLLATE=utf8mb3_general_ci;

-- Genres_has_Songs sample data
INSERT INTO `Genres_has_Songs` (`genre_id`, `song_id`) VALUES
(1, 1),
(1, 2),
(1, 3);


-- Preferences table
CREATE TABLE `Preferences` (
  `user_id` int(11) NOT NULL,
  `song_id` int(11) NOT NULL,
  `transpose` int(11) NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb3 COLLATE=utf8mb3_general_ci;

-- Preferences sample data
INSERT INTO `Preferences` (`user_id`, `song_id`, `transpose`) VALUES
(1, 1, 1),
(1, 2, 2),
(2, 1, 2);

-- Nullable relationship as song can exist without an artist (e.g. AI generated songs, folk songs with no known artist)
-- Songs table
CREATE TABLE `Songs` (
  `song_id` int(11) NOT NULL,
  `artist_id` int(11) NULL,
  `song_name` varchar(50) NOT NULL,
  `key_name` varchar(20) NOT NULL,
  `chord_lyrics` text NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb3 COLLATE=utf8mb3_general_ci;

-- Songs sample data
INSERT INTO `Songs` (`song_id`, `artist_id`, `song_name`, `key_name`, `chord_lyrics`) VALUES
(1, 1, 'Just the way you are', 'C major', 'C Am F G'),
(2, 2, 'Blank Space', 'G major', 'G Em C D'),
(3, 3, 'See you again', 'F major', 'F Dm Bb C');


-- Users table
CREATE TABLE `Users` (
  `user_id` int(11) NOT NULL,
  `user_name` varchar(50) NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb3 COLLATE=utf8mb3_general_ci;

-- Users sample data
INSERT INTO `Users` (`user_id`, `user_name`) VALUES
(1, 'Ajinkya'),
(2, 'Dhaya'),
(3, 'Sarvesh');


-- Indexes for table `Artists`
ALTER TABLE `Artists`
  ADD PRIMARY KEY (`artist_id`);

-- Indexes for table `Genres`
ALTER TABLE `Genres`
  ADD PRIMARY KEY (`genre_id`);

-- Indexes for table `Genres_has_Artists`
ALTER TABLE `Genres_has_Artists`
  ADD PRIMARY KEY (`genre_id`,`artist_id`) USING BTREE;

-- Indexes for table `Genres_has_Songs`
ALTER TABLE `Genres_has_Songs`
  ADD PRIMARY KEY (`genre_id`,`song_id`) USING BTREE;

-- Indexes for table `Preferences`
ALTER TABLE `Preferences`
  ADD PRIMARY KEY (`user_id`,`song_id`) USING BTREE;

-- Indexes for table `Songs`
ALTER TABLE `Songs`
  ADD PRIMARY KEY (`song_id`);

-- Indexes for table `Users`
ALTER TABLE `Users`
  ADD PRIMARY KEY (`user_id`);

-- AUTO_INCREMENT for table `Artists`
ALTER TABLE `Artists`
  MODIFY `artist_id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=4;

-- AUTO_INCREMENT for table `Genres`
ALTER TABLE `Genres`
  MODIFY `genre_id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=7;

-- AUTO_INCREMENT for table `Songs`
ALTER TABLE `Songs`
  MODIFY `song_id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=4;

-- AUTO_INCREMENT for table `Users`
ALTER TABLE `Users`
  MODIFY `user_id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=7;


-- -- Constraints for table `Genres_has_Artists`
-- ALTER TABLE `Genres_has_Artists`
--   ADD CONSTRAINT `Genres_has_Artists_ibfk_1` FOREIGN KEY (`artist_id`) REFERENCES `Artists` (`artist_id`),
--   ADD CONSTRAINT `Genres_has_Artists_ibfk_2` FOREIGN KEY (`genre_id`) REFERENCES `Genres` (`genre_id`);

-- -- Constraints for table `Genres_has_Songs`
-- ALTER TABLE `Genres_has_Songs`
--   ADD CONSTRAINT `Genres_has_Songs_ibfk_1` FOREIGN KEY (`genre_id`) REFERENCES `Genres` (`genre_id`),
--   ADD CONSTRAINT `Genres_has_Songs_ibfk_2` FOREIGN KEY (`song_id`) REFERENCES `Songs` (`song_id`);

-- -- Constraints for table `Preferences`
-- ALTER TABLE `Preferences`
--   ADD CONSTRAINT `Preferences_ibfk_1` FOREIGN KEY (`song_id`) REFERENCES `Songs` (`song_id`),
--   ADD CONSTRAINT `Preferences_ibfk_2` FOREIGN KEY (`user_id`) REFERENCES `Users` (`user_id`);

-- -- Constraints for table `Songs`
-- ALTER TABLE `Songs`
--   ADD CONSTRAINT `Songs_ibfk_1` FOREIGN KEY (`artist_id`) REFERENCES `Artists` (`artist_id`);

-- Adding on delete cascade to the foreign keys
ALTER TABLE `Genres_has_Artists` ADD CONSTRAINT `Genres_has_Artists_ibfk_3` FOREIGN KEY (`artist_id`) REFERENCES `Artists` (`artist_id`) ON DELETE CASCADE;
ALTER TABLE `Genres_has_Artists` ADD CONSTRAINT `Genres_has_Artists_ibfk_4` FOREIGN KEY (`genre_id`) REFERENCES `Genres` (`genre_id`) ON DELETE CASCADE;

ALTER TABLE `Genres_has_Songs` ADD CONSTRAINT `Genres_has_Songs_ibfk_3` FOREIGN KEY (`genre_id`) REFERENCES `Genres` (`genre_id`) ON DELETE CASCADE;
ALTER TABLE `Genres_has_Songs` ADD CONSTRAINT `Genres_has_Songs_ibfk_4` FOREIGN KEY (`song_id`) REFERENCES `Songs` (`song_id`) ON DELETE CASCADE;

ALTER TABLE `Preferences` ADD CONSTRAINT `Preferences_ibfk_3` FOREIGN KEY (`song_id`) REFERENCES `Songs` (`song_id`) ON DELETE CASCADE;
ALTER TABLE `Preferences` ADD CONSTRAINT `Preferences_ibfk_4` FOREIGN KEY (`user_id`) REFERENCES `Users` (`user_id`) ON DELETE CASCADE;

-- deleting the artist sets the artist_id to null in the songs table and make it nullable
ALTER TABLE `Songs` ADD CONSTRAINT `Songs_ibfk_2` FOREIGN KEY (`artist_id`) REFERENCES `Artists` (`artist_id`) ON DELETE SET NULL;

COMMIT;