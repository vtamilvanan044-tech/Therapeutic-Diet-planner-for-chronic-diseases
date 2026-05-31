package com.example.dietplanner.service;

import com.example.dietplanner.entity.*;
import com.example.dietplanner.repository.*;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestParam;

import java.time.LocalDate;
import java.time.LocalDateTime;
import java.util.*;
import java.util.stream.Collectors;

@Service
public class PatientService {
    
    @Autowired private PatientRepository patientRepository;
  
    @Autowired private FeedbackRepository feedbackRepository;
    
    // 🔥 YOUR EXACT FORMAT - 50+ FOODS DATABASE
 // 🔥 COMPLETE 70+ FOODS - ALL DISEASES + ALL AGE GROUPS!
    private final List<Map<String, Object>> ALL_FOODS = Arrays.asList(
        
    		createFood(1, "Milk Porridge", "diabetes", "0-20", 130, "1 cup", "breakfast", "https://i.postimg.cc/85dY8w2Q/milk-porridge.jpg"),
            createFood(2, "Poha", "diabetes", "0-20", 140, "1 bowl", "breakfast", "🍚"),
            createFood(3, "Fruit Yogurt", "diabetes", "0-20", 110, "1 bowl", "breakfast", "🥛"),
            createFood(4, "Oats Pancake", "diabetes", "0-20", 120, "2 pcs", "breakfast", "🥞"),
            
            // LUNCH  
            createFood(5, "Vegetable Rice", "diabetes", "0-20", 180, "1/2 cup", "lunch", "🍚"),
            createFood(6, "Masoor Dal", "diabetes", "0-20", 140, "1 bowl", "lunch", "🍲"),
            createFood(7, "Carrot Poriyal", "diabetes", "0-20", 90, "1 cup", "lunch", "🥕"),
            createFood(8, "Cucumber Raita", "diabetes", "0-20", 80, "1 bowl", "lunch", "🥒"),
            
            // SNACKS
            createFood(9, "Banana", "diabetes", "0-20", 90, "1 small", "snacks", "🍌"),
            createFood(10, "Apple Slices", "diabetes", "0-20", 80, "1 cup", "snacks", "🍎"),
            createFood(11, "Boiled Chana", "diabetes", "0-20", 120, "1/2 cup", "snacks", "🌰"),
            createFood(12, "Milk", "diabetes", "0-20", 120, "1 glass", "snacks", "🥛"),
            
            // DINNER
            createFood(13, "Vegetable Soup", "diabetes", "0-20", 100, "1 bowl", "dinner", "🥣"),
            createFood(14, "Ragi Roti", "diabetes", "0-20", 150, "2 pcs", "dinner", "🥙"),
            createFood(15, "Bean Poriyal", "diabetes", "0-20", 120, "1 cup", "dinner", "🌱"),
            createFood(16, "Khichdi", "diabetes", "0-20", 160, "1 bowl", "dinner", "🍲"),
            
            // 🔥 21-40 ADULTS - DIABETES (16 foods)
            // BREAKFAST
            createFood(17, "Idli", "diabetes", "21-40", 120, "2 pcs", "breakfast", "🥞"),
            createFood(18, "Ragi Dosa", "diabetes", "21-40", 140, "1 pc", "breakfast", "🥞"),
            createFood(19, "Oats Idli", "diabetes", "21-40", 110, "2 pcs", "breakfast", "🥞"),
            createFood(20, "Vegetable Upma", "diabetes", "21-40", 220, "1 bowl", "breakfast", "🥄"),
            
            // LUNCH
            createFood(21, "Brown Rice", "diabetes", "21-40", 200, "1/2 cup", "lunch", "🍚"),
            createFood(22, "Moong Dal", "diabetes", "21-40", 150, "1 bowl", "lunch", "🍲"),
            createFood(23, "Cabbage Poriyal", "diabetes", "21-40", 90, "1 cup", "lunch", "🥬"),
            createFood(24, "Cauliflower Curry", "diabetes", "21-40", 100, "1 bowl", "lunch", "🥦"),
            
            // SNACKS
            createFood(25, "Apple", "diabetes", "21-40", 95, "1 medium", "snacks", "🍎"),
            createFood(26, "Almonds", "diabetes", "21-40", 160, "8 pcs", "snacks", "🥜"),
            createFood(27, "Boiled Chana", "diabetes", "21-40", 120, "1/2 cup", "snacks", "🌰"),
            createFood(28, "Green Tea", "diabetes", "21-40", 0, "1 cup", "snacks", "🍵"),
            
            // DINNER
            createFood(29, "Vegetable Soup", "diabetes", "21-40", 100, "1 bowl", "dinner", "🥣"),
            createFood(30, "Ragi Roti", "diabetes", "21-40", 150, "2 pcs", "dinner", "🥙"),
            createFood(31, "Bean Poriyal", "diabetes", "21-40", 120, "1 cup", "dinner", "🌱"),
            createFood(32, "Moong Dal Soup", "diabetes", "21-40", 130, "1 bowl", "dinner", "🥣"),
            
            // 🔥 40-60 MIDDLE AGE - DIABETES (16 foods)
            // BREAKFAST
            createFood(33, "Oats Porridge", "diabetes", "40-60", 180, "1 cup", "breakfast", "🥣"),
            createFood(34, "Ragi Java", "diabetes", "40-60", 140, "1 glass", "breakfast", "☕"),
            createFood(35, "Moong Dal Cheela", "diabetes", "40-60", 160, "2 pcs", "breakfast", "🥞"),
            createFood(36, "Vegetable Dalia", "diabetes", "40-60", 170, "1 bowl", "breakfast", "🥄"),
            
            // LUNCH
            createFood(37, "Ragi Mudde", "diabetes", "40-60", 280, "1 ball", "lunch", "🍚"),
            createFood(38, "Green Gram Dal", "diabetes", "40-60", 140, "1 bowl", "lunch", "🍲"),
            createFood(39, "Beetroot Poriyal", "diabetes", "40-60", 110, "1 cup", "lunch", "🥕"),
            createFood(40, "Cabbage Stirfry", "diabetes", "40-60", 90, "1 cup", "lunch", "🥬"),
            
            // SNACKS
            createFood(41, "Orange", "diabetes", "40-60", 85, "1 medium", "snacks", "🍊"),
            createFood(42, "Walnuts", "diabetes", "40-60", 150, "8 pcs", "snacks", "🥜"),
            createFood(43, "Roasted Makhana", "diabetes", "40-60", 100, "1 cup", "snacks", "🌰"),
            createFood(44, "Herbal Tea", "diabetes", "40-60", 0, "1 cup", "snacks", "🍵"),
            
            // DINNER
            createFood(45, "Clear Soup", "diabetes", "40-60", 80, "1 bowl", "dinner", "🥣"),
            createFood(46, "Jowar Roti", "diabetes", "40-60", 140, "2 pcs", "dinner", "🥙"),
            createFood(47, "French Beans", "diabetes", "40-60", 110, "1 cup", "dinner", "🌱"),
            createFood(48, "Masoor Dal", "diabetes", "40-60", 140, "1 bowl", "dinner", "🍲"),
            
            // 🔥 60+ SENIORS - DIABETES (16 foods)
            // BREAKFAST
            createFood(49, "Ragi Kanji", "diabetes", "60+", 130, "1 glass", "breakfast", "☕"),
            createFood(50, "Oats Upma", "diabetes", "60+", 160, "1 bowl", "breakfast", "🥄"),
            createFood(51, "Idli (Small)", "diabetes", "60+", 100, "2 pcs", "breakfast", "🥞"),
            createFood(52, "Milk Porridge", "diabetes", "60+", 140, "1 cup", "breakfast", "🥛"),
            
            // LUNCH
            createFood(53, "White Rice", "diabetes", "60+", 150, "1/2 cup", "lunch", "🍚"),
            createFood(54, "Toor Dal", "diabetes", "60+", 130, "1 bowl", "lunch", "🍲"),
            createFood(55, "Onion Raita", "diabetes", "60+", 60, "1 bowl", "lunch", "🧅"),
            createFood(56, "Radish Poriyal", "diabetes", "60+", 50, "1 cup", "lunch", "🥬"),
            
            // SNACKS
            createFood(57, "Papaya", "diabetes", "60+", 70, "1 cup", "snacks", "🍈"),
            createFood(58, "Almonds", "diabetes", "60+", 160, "6 pcs", "snacks", "🥜"),
            createFood(59, "Puffed Rice", "diabetes", "60+", 110, "1 cup", "snacks", "🍚"),
            createFood(60, "Buttermilk", "diabetes", "60+", 80, "1 glass", "snacks", "🥛"),
            
            // DINNER
            createFood(61, "Vegetable Soup", "diabetes", "60+", 100, "1 bowl", "dinner", "🥣"),
            createFood(62, "Ragi Roti (Small)", "diabetes", "60+", 120, "1 pc", "dinner", "🥙"),
            createFood(63, "Brinjal Chutney", "diabetes", "60+", 90, "1 bowl", "dinner", "🍆"),
            createFood(64, "Cabbage Poriyal", "diabetes", "60+", 90, "1 cup", "dinner", "🥬"),
         // 🔥 0-20 KIDS - BP (16 foods)
            // BREAKFAST
            createFood(1, "Oats Porridge", "bp", "0-20", 130, "1 cup", "breakfast", "🥣"),
            createFood(2, "Fruit Yogurt", "bp", "0-20", 110, "1 bowl", "breakfast", "🥛"),
            createFood(3, "Ragi Kanji", "bp", "0-20", 120, "1 glass", "breakfast", "☕"),
            createFood(4, "Poha", "bp", "0-20", 140, "1 bowl", "breakfast", "🍚"),
            
            // LUNCH
            createFood(5, "Vegetable Rice", "bp", "0-20", 160, "1/2 cup", "lunch", "🍚"),
            createFood(6, "Moong Dal", "bp", "0-20", 140, "1 bowl", "lunch", "🍲"),
            createFood(7, "Carrot Poriyal", "bp", "0-20", 90, "1 cup", "lunch", "🥕"),
            createFood(8, "Cucumber Raita", "bp", "0-20", 80, "1 bowl", "lunch", "🥒"),
            
            // SNACKS
            createFood(9, "Apple Slices", "bp", "0-20", 80, "1 cup", "snacks", "🍎"),
            createFood(10, "Carrot Sticks", "bp", "0-20", 40, "1 cup", "snacks", "🥕"),
            createFood(11, "Boiled Chana", "bp", "0-20", 120, "1/2 cup", "snacks", "🌰"),
            createFood(12, "Low Fat Milk", "bp", "0-20", 100, "1 glass", "snacks", "🥛"),
            
            // DINNER
            createFood(13, "Vegetable Soup", "bp", "0-20", 100, "1 bowl", "dinner", "🥣"),
            createFood(14, "Ragi Roti", "bp", "0-20", 150, "2 pcs", "dinner", "🥙"),
            createFood(15, "Bean Poriyal", "bp", "0-20", 120, "1 cup", "dinner", "🌱"),
            createFood(16, "Khichdi", "bp", "0-20", 160, "1 bowl", "dinner", "🍲"),
            
            // 🔥 21-40 ADULTS - BP (16 foods)
            // BREAKFAST
            createFood(17, "Ragi Porridge", "bp", "21-40", 150, "1 bowl", "breakfast", "🥄"),
            createFood(18, "Moong Dal Cheela", "bp", "21-40", 160, "2 pcs", "breakfast", "🥞"),
            createFood(19, "Oats Idli", "bp", "21-40", 110, "2 pcs", "breakfast", "🥞"),
            createFood(20, "Fruit Smoothie", "bp", "21-40", 120, "1 glass", "breakfast", "🍓"),
            
            // LUNCH
            createFood(21, "Brown Rice", "bp", "21-40", 200, "1/2 cup", "lunch", "🍚"),
            createFood(22, "Green Gram Dal", "bp", "21-40", 140, "1 bowl", "lunch", "🍲"),
            createFood(23, "Beetroot Poriyal", "bp", "21-40", 110, "1 cup", "lunch", "🥕"),
            createFood(24, "Cabbage Poriyal", "bp", "21-40", 90, "1 cup", "lunch", "🥬"),
            
            // SNACKS
            createFood(25, "Orange", "bp", "21-40", 85, "1 medium", "snacks", "🍊"),
            createFood(26, "Walnuts", "bp", "21-40", 150, "8 pcs", "snacks", "🥜"),
            createFood(27, "Cucumber Slices", "bp", "21-40", 30, "1 cup", "snacks", "🥒"),
            createFood(28, "Herbal Tea", "bp", "21-40", 0, "1 cup", "snacks", "🍵"),
            
            // DINNER
            createFood(29, "Clear Vegetable Soup", "bp", "21-40", 90, "1 bowl", "dinner", "🥣"),
            createFood(30, "Jowar Roti", "bp", "21-40", 140, "2 pcs", "dinner", "🥙"),
            createFood(31, "French Beans", "bp", "21-40", 110, "1 cup", "dinner", "🌱"),
            createFood(32, "Moong Dal Soup", "bp", "21-40", 130, "1 bowl", "dinner", "🥣"),
            
            // 🔥 40-60 MIDDLE AGE - BP (16 foods)
            // BREAKFAST
            createFood(33, "Oats Porridge", "bp", "40-60", 180, "1 cup", "breakfast", "🥣"),
            createFood(34, "Ragi Java", "bp", "40-60", 140, "1 glass", "breakfast", "☕"),
            createFood(35, "Vegetable Dalia", "bp", "40-60", 170, "1 bowl", "breakfast", "🥄"),
            createFood(36, "Low Fat Yogurt", "bp", "40-60", 120, "1 bowl", "breakfast", "🥛"),
            
            // LUNCH
            createFood(37, "Millets Rice", "bp", "40-60", 190, "1/2 cup", "lunch", "🍚"),
            createFood(38, "Masoor Dal", "bp", "40-60", 140, "1 bowl", "lunch", "🍲"),
            createFood(39, "Carrot Stirfry", "bp", "40-60", 100, "1 cup", "lunch", "🥕"),
            createFood(40, "Onion Raita", "bp", "40-60", 60, "1 bowl", "lunch", "🧅"),
            
            // SNACKS
            createFood(41, "Papaya", "bp", "40-60", 70, "1 cup", "snacks", "🍈"),
            createFood(42, "Almonds", "bp", "40-60", 160, "8 pcs", "snacks", "🥜"),
            createFood(43, "Roasted Makhana", "bp", "40-60", 100, "1 cup", "snacks", "🌰"),
            createFood(44, "Green Tea", "bp", "40-60", 0, "1 cup", "snacks", "🍵"),
            
            // DINNER
            createFood(45, "Vegetable Soup", "bp", "40-60", 100, "1 bowl", "dinner", "🥣"),
            createFood(46, "Ragi Roti", "bp", "40-60", 150, "2 pcs", "dinner", "🥙"),
            createFood(47, "Spinach Poriyal", "bp", "40-60", 80, "1 cup", "dinner", "🥬"),
            createFood(48, "Toor Dal Soup", "bp", "40-60", 130, "1 bowl", "dinner", "🥣"),
            
            // 🔥 60+ SENIORS - BP (16 foods)
            // BREAKFAST
            createFood(49, "Ragi Kanji", "bp", "60+", 130, "1 glass", "breakfast", "☕"),
            createFood(50, "Oats Upma", "bp", "60+", 160, "1 bowl", "breakfast", "🥄"),
            createFood(51, "Moong Dal Cheela", "bp", "60+", 150, "2 pcs", "breakfast", "🥞"),
            createFood(52, "Milk Porridge", "bp", "60+", 140, "1 cup", "breakfast", "🥛"),
            
            // LUNCH
            createFood(53, "White Rice", "bp", "60+", 150, "1/2 cup", "lunch", "🍚"),
            createFood(54, "Moong Dal", "bp", "60+", 140, "1 bowl", "lunch", "🍲"),
            createFood(55, "Cabbage Poriyal", "bp", "60+", 90, "1 cup", "lunch", "🥬"),
            createFood(56, "Onion Raita", "bp", "60+", 60, "1 bowl", "lunch", "🧅"),
            
            // SNACKS
            createFood(57, "Guava", "bp", "60+", 70, "1 medium", "snacks", "🍈"),
            createFood(58, "Walnuts", "bp", "60+", 150, "6 pcs", "snacks", "🥜"),
            createFood(59, "Puffed Rice", "bp", "60+", 110, "1 cup", "snacks", "🍚"),
            createFood(60, "Buttermilk", "bp", "60+", 80, "1 glass", "snacks", "🥛"),
            
            // DINNER
            createFood(61, "Clear Soup", "bp", "60+", 80, "1 bowl", "dinner", "🥣"),
            createFood(62, "Ragi Roti (Small)", "bp", "60+", 120, "1 pc", "dinner", "🥙"),
            createFood(63, "Radish Poriyal", "bp", "60+", 50, "1 cup", "dinner", "🥬"),
            createFood(64, "Dal Water", "bp", "60+", 90, "1 bowl", "dinner", "🥣"),
         // 🔥 0-20 KIDS - HEART (16 foods)
            // BREAKFAST
            createFood(1, "Oats Porridge", "heart", "0-20", 130, "1 cup", "breakfast", "🥣"),
            createFood(2, "Fruit Yogurt", "heart", "0-20", 110, "1 bowl", "breakfast", "🥛"),
            createFood(3, "Poha", "heart", "0-20", 140, "1 bowl", "breakfast", "🍚"),
            createFood(4, "Vegetable Dalia", "heart", "0-20", 170, "1 bowl", "breakfast", "🥄"),
            
            // LUNCH
            createFood(5, "Brown Rice", "heart", "0-20", 200, "1/2 cup", "lunch", "🍚"),
            createFood(6, "Moong Dal", "heart", "0-20", 150, "1 bowl", "lunch", "🍲"),
            createFood(7, "Cabbage Poriyal", "heart", "0-20", 90, "1 cup", "lunch", "🥬"),
            createFood(8, "Carrot Stirfry", "heart", "0-20", 100, "1 cup", "lunch", "🥕"),
            
            // SNACKS
            createFood(9, "Apple", "heart", "0-20", 95, "1 medium", "snacks", "🍎"),
            createFood(10, "Almonds", "heart", "0-20", 160, "6 pcs", "snacks", "🥜"),
            createFood(11, "Flaxseed Ladoo", "heart", "0-20", 90, "1 pc", "snacks", "🍬"),
            createFood(12, "Low Fat Milk", "heart", "0-20", 100, "1 glass", "snacks", "🥛"),
            
            // DINNER
            createFood(13, "Vegetable Soup", "heart", "0-20", 100, "1 bowl", "dinner", "🥣"),
            createFood(14, "Oats Chapati", "heart", "0-20", 120, "2 pcs", "dinner", "🥙"),
            createFood(15, "Bean Poriyal", "heart", "0-20", 120, "1 cup", "dinner", "🌱"),
            createFood(16, "Khichdi", "heart", "0-20", 160, "1 bowl", "dinner", "🍲"),
            
            // 🔥 21-40 ADULTS - HEART (16 foods)
            // BREAKFAST
            createFood(17, "Oats Idli", "heart", "21-40", 110, "2 pcs", "breakfast", "🥞"),
            createFood(18, "Vegetable Upma", "heart", "21-40", 220, "1 bowl", "breakfast", "🥄"),
            createFood(19, "Puttu", "heart", "21-40", 200, "1 pc", "breakfast", "🍚"),
            createFood(20, "Fruit Smoothie", "heart", "21-40", 120, "1 glass", "breakfast", "🍓"),
            
            // LUNCH
            createFood(21, "Oats Chapati", "heart", "21-40", 120, "2 nos", "lunch", "🥙"),
            createFood(22, "Grilled Paneer", "heart", "21-40", 180, "100g", "lunch", "🧀"),
            createFood(23, "Spinach Curry", "heart", "21-40", 80, "1 bowl", "lunch", "🥬"),
            createFood(24, "Moong Dal", "heart", "21-40", 150, "1 bowl", "lunch", "🍲"),
            
            // SNACKS
            createFood(25, "Walnuts", "heart", "21-40", 150, "8 pcs", "snacks", "🥜"),
            createFood(26, "Orange", "heart", "21-40", 85, "1 medium", "snacks", "🍊"),
            createFood(27, "Roasted Makhana", "heart", "21-40", 100, "1 cup", "snacks", "🌰"),
            createFood(28, "Green Tea", "heart", "21-40", 0, "1 cup", "snacks", "🍵"),
            
            // DINNER
            createFood(29, "Clear Soup", "heart", "21-40", 90, "1 bowl", "dinner", "🥣"),
            createFood(30, "Jowar Roti", "heart", "21-40", 140, "2 pcs", "dinner", "🥙"),
            createFood(31, "French Beans", "heart", "21-40", 110, "1 cup", "dinner", "🌱"),
            createFood(32, "Masoor Dal Soup", "heart", "21-40", 140, "1 bowl", "dinner", "🥣"),
            
            // 🔥 40-60 MIDDLE AGE - HEART (16 foods)
            // BREAKFAST
            createFood(33, "Oats Dosa", "heart", "40-60", 130, "1 pc", "breakfast", "🥞"),
            createFood(34, "Vegetable Dalia", "heart", "40-60", 170, "1 bowl", "breakfast", "🥄"),
            createFood(35, "Low Fat Yogurt", "heart", "40-60", 120, "1 bowl", "breakfast", "🥛"),
            createFood(36, "Ragi Java", "heart", "40-60", 140, "1 glass", "breakfast", "☕"),
            
            // LUNCH
            createFood(37, "Millets Rice", "heart", "40-60", 190, "1/2 cup", "lunch", "🍚"),
            createFood(38, "Green Gram Dal", "heart", "40-60", 140, "1 bowl", "lunch", "🍲"),
            createFood(39, "Beetroot Poriyal", "heart", "40-60", 110, "1 cup", "lunch", "🥕"),
            createFood(40, "Cauliflower Stirfry", "heart", "40-60", 90, "1 cup", "lunch", "🥦"),
            
            // SNACKS
            createFood(41, "Papaya", "heart", "40-60", 70, "1 cup", "snacks", "🍈"),
            createFood(42, "Flaxseed Ladoo", "heart", "40-60", 90, "1 pc", "snacks", "🍬"),
            createFood(43, "Almonds", "heart", "40-60", 160, "8 pcs", "snacks", "🥜"),
            createFood(44, "Herbal Tea", "heart", "40-60", 0, "1 cup", "snacks", "🍵"),
            
            // DINNER
            createFood(45, "Vegetable Soup", "heart", "40-60", 100, "1 bowl", "dinner", "🥣"),
            createFood(46, "Ragi Roti", "heart", "40-60", 150, "2 pcs", "dinner", "🥙"),
            createFood(47, "Spinach Poriyal", "heart", "40-60", 80, "1 cup", "dinner", "🥬"),
            createFood(48, "Toor Dal Soup", "heart", "40-60", 130, "1 bowl", "dinner", "🥣"),
            
            // 🔥 60+ SENIORS - HEART (16 foods)
            // BREAKFAST
            createFood(49, "Oats Upma", "heart", "60+", 160, "1 bowl", "breakfast", "🥄"),
            createFood(50, "Milk Porridge", "heart", "60+", 140, "1 cup", "breakfast", "🥛"),
            createFood(51, "Puttu (Small)", "heart", "60+", 180, "1 pc", "breakfast", "🍚"),
            createFood(52, "Ragi Kanji", "heart", "60+", 130, "1 glass", "breakfast", "☕"),
            
            // LUNCH
            createFood(53, "White Rice", "heart", "60+", 150, "1/2 cup", "lunch", "🍚"),
            createFood(54, "Moong Dal", "heart", "60+", 140, "1 bowl", "lunch", "🍲"),
            createFood(55, "Cabbage Poriyal", "heart", "60+", 90, "1 cup", "lunch", "🥬"),
            createFood(56, "Onion Raita", "heart", "60+", 60, "1 bowl", "lunch", "🧅"),
            
            // SNACKS
            createFood(57, "Guava", "heart", "60+", 70, "1 medium", "snacks", "🍈"),
            createFood(58, "Walnuts", "heart", "60+", 150, "6 pcs", "snacks", "🥜"),
            createFood(59, "Puffed Rice", "heart", "60+", 110, "1 cup", "snacks", "🍚"),
            createFood(60, "Buttermilk", "heart", "60+", 80, "1 glass", "snacks", "🥛"),
            
            // DINNER
            createFood(61, "Clear Soup", "heart", "60+", 80, "1 bowl", "dinner", "🥣"),
            createFood(62, "Ragi Roti (Small)", "heart", "60+", 120, "1 pc", "dinner", "🥙"),
            createFood(63, "Radish Poriyal", "heart", "60+", 50, "1 cup", "dinner", "🥬"),
            createFood(64, "Dal Water", "heart", "60+", 90, "1 bowl", "dinner", "🥣"),
         // 🔥 0-20 KIDS - KIDNEY (16 foods) - LOW POTASSIUM!
            // BREAKFAST
            createFood(1, "White Rice Porridge", "kidney", "0-20", 120, "1 cup", "breakfast", "🍚"),
            createFood(2, "Apple Puree", "kidney", "0-20", 90, "1/2 cup", "breakfast", "🍎"),
            createFood(3, "Cream of Rice", "kidney", "0-20", 110, "1 bowl", "breakfast", "🥄"),
            createFood(4, "Cauliflower Puree", "kidney", "0-20", 80, "1/2 cup", "breakfast", "🥦"),
            
            // LUNCH
            createFood(5, "White Rice", "kidney", "0-20", 150, "1/2 cup", "lunch", "🍚"),
            createFood(6, "Chicken (Boiled)", "kidney", "0-20", 120, "50g", "lunch", "🍗"),
            createFood(7, "Cabbage Stirfry", "kidney", "0-20", 70, "1 cup", "lunch", "🥬"),
            createFood(8, "Cucumber Slices", "kidney", "0-20", 30, "1 cup", "lunch", "🥒"),
            
            // SNACKS
            createFood(9, "Apple Slices", "kidney", "0-20", 95, "1 small", "snacks", "🍎"),
            createFood(10, "Rice Crackers", "kidney", "0-20", 80, "6 pcs", "snacks", "🍘"),
            createFood(11, "Cauliflower Florets", "kidney", "0-20", 40, "1 cup", "snacks", "🥦"),
            createFood(12, "Clear Broth", "kidney", "0-20", 20, "1 cup", "snacks", "🥣"),
            
            // DINNER
            createFood(13, "Vegetable Clear Soup", "kidney", "0-20", 60, "1 bowl", "dinner", "🥣"),
            createFood(14, "White Bread", "kidney", "0-20", 80, "2 slices", "dinner", "🍞"),
            createFood(15, "Onion Poriyal", "kidney", "0-20", 50, "1 cup", "dinner", "🧅"),
            createFood(16, "Egg White", "kidney", "0-20", 40, "2 pcs", "dinner", "🥚"),
            
            // 🔥 21-40 ADULTS - KIDNEY (16 foods)
            // BREAKFAST
            createFood(17, "White Rice Kanji", "kidney", "21-40", 130, "1 bowl", "breakfast", "🍚"),
            createFood(18, "Boiled Egg White", "kidney", "21-40", 80, "2 pcs", "breakfast", "🥚"),
            createFood(19, "Cabbage Upma", "kidney", "21-40", 140, "1 bowl", "breakfast", "🥄"),
            createFood(20, "Apple Compote", "kidney", "21-40", 100, "1 bowl", "breakfast", "🍎"),
            
            // LUNCH
            createFood(21, "White Rice", "kidney", "21-40", 150, "1/2 cup", "lunch", "🍚"),
            createFood(22, "Chicken Breast", "kidney", "21-40", 140, "75g", "lunch", "🍗"),
            createFood(23, "Cauliflower Curry", "kidney", "21-40", 90, "1 cup", "lunch", "🥦"),
            createFood(24, "Green Beans", "kidney", "21-40", 70, "1 cup", "lunch", "🌱"),
            
            // SNACKS
            createFood(25, "Pineapple Chunks", "kidney", "21-40", 80, "1 cup", "snacks", "🍍"),
            createFood(26, "Rice Puffs", "kidney", "21-40", 100, "1 cup", "snacks", "🍚"),
            createFood(27, "Cucumber Sticks", "kidney", "21-40", 30, "1 cup", "snacks", "🥒"),
            createFood(28, "Lemon Water", "kidney", "21-40", 5, "1 glass", "snacks", "🍋"),
            
            // DINNER
            createFood(29, "Clear Chicken Soup", "kidney", "21-40", 80, "1 bowl", "dinner", "🥣"),
            createFood(30, "Maida Roti", "kidney", "21-40", 120, "2 pcs", "dinner", "🥙"),
            createFood(31, "Lettuce Salad", "kidney", "21-40", 40, "1 cup", "dinner", "🥬"),
            createFood(32, "Egg White Omelette", "kidney", "21-40", 100, "2 eggs", "dinner", "🥚"),
            
            // 🔥 40-60 MIDDLE AGE - KIDNEY (16 foods)
            // BREAKFAST
            createFood(33, "Suji Upma", "kidney", "40-60", 160, "1 bowl", "breakfast", "🥄"),
            createFood(34, "Boiled Chicken", "kidney", "40-60", 150, "75g", "breakfast", "🍗"),
            createFood(35, "White Bread Toast", "kidney", "40-60", 100, "2 slices", "breakfast", "🍞"),
            createFood(36, "Cabbage Poriyal", "kidney", "40-60", 70, "1 cup", "breakfast", "🥬"),
            
            // LUNCH
            createFood(37, "White Rice", "kidney", "40-60", 150, "1/2 cup", "lunch", "🍚"),
            createFood(38, "Fish (Low Phos)", "kidney", "40-60", 130, "75g", "lunch", "🐟"),
            createFood(39, "Onion Raita", "kidney", "40-60", 60, "1 bowl", "lunch", "🧅"),
            createFood(40, "Radish Stirfry", "kidney", "40-60", 50, "1 cup", "lunch", "🥬"),
            
            // SNACKS
            createFood(41, "Cranberries", "kidney", "40-60", 70, "1/2 cup", "snacks", "🍒"),
            createFood(42, "Pita Bread", "kidney", "40-60", 110, "1 pc", "snacks", "🍞"),
            createFood(43, "Cauliflower Bites", "kidney", "40-60", 60, "1 cup", "snacks", "🥦"),
            createFood(44, "Rice Cakes", "kidney", "40-60", 90, "2 pcs", "snacks", "🍘"),
            
            // DINNER
            createFood(45, "Vegetable Broth", "kidney", "40-60", 50, "1 bowl", "dinner", "🥣"),
            createFood(46, "White Flour Chapati", "kidney", "40-60", 110, "2 pcs", "dinner", "🥙"),
            createFood(47, "Green Pepper Stirfry", "kidney", "40-60", 60, "1 cup", "dinner", "🫑"),
            createFood(48, "Chicken Clear Soup", "kidney", "40-60", 80, "1 bowl", "dinner", "🥣"),
            
            // 🔥 60+ SENIORS - KIDNEY (16 foods)
            // BREAKFAST
            createFood(49, "Rice Kanji", "kidney", "60+", 120, "1 bowl", "breakfast", "🍚"),
            createFood(50, "Egg White Scramble", "kidney", "60+", 90, "2 eggs", "breakfast", "🥚"),
            createFood(51, "Suji Porridge", "kidney", "60+", 130, "1 cup", "breakfast", "🥄"),
            createFood(52, "Apple Slices", "kidney", "60+", 95, "1 small", "breakfast", "🍎"),
            
            // LUNCH
            createFood(53, "White Rice (Small)", "kidney", "60+", 120, "1/3 cup", "lunch", "🍚"),
            createFood(54, "Boiled Egg White", "kidney", "60+", 80, "2 pcs", "lunch", "🥚"),
            createFood(55, "Cucumber Raita", "kidney", "60+", 40, "1 bowl", "lunch", "🥒"),
            createFood(56, "Onion Salad", "kidney", "60+", 30, "1 cup", "lunch", "🧅"),
            
            // SNACKS
            createFood(57, "Strawberries", "kidney", "60+", 50, "5 pcs", "snacks", "🍓"),
            createFood(58, "Unsalted Popcorn", "kidney", "60+", 80, "1 cup", "snacks", "🍿"),
            createFood(59, "Rice Crackers", "kidney", "60+", 70, "6 pcs", "snacks", "🍘"),
            createFood(60, "Clear Soup", "kidney", "60+", 20, "1 cup", "snacks", "🥣"),
            
            // DINNER
            createFood(61, "Vegetable Clear Soup", "kidney", "60+", 50, "1 bowl", "dinner", "🥣"),
            createFood(62, "White Bread (Small)", "kidney", "60+", 60, "1 slice", "dinner", "🍞"),
            createFood(63, "Cabbage (Boiled)", "kidney", "60+", 40, "1/2 cup", "dinner", "🥬"),
            createFood(64, "Egg White Soup", "kidney", "60+", 70, "1 bowl", "dinner", "🥚"),
            
            // 🔥 0-20 KIDS - FATTY LIVER (16 foods)
            // BREAKFAST
            createFood(1, "Oats Porridge", "fattyliver", "0-20", 130, "1 cup", "breakfast", "🥣"),
            createFood(2, "Apple Slices", "fattyliver", "0-20", 95, "1 cup", "breakfast", "🍎"),
            createFood(3, "Ragi Kanji", "fattyliver", "0-20", 120, "1 glass", "breakfast", "☕"),
            createFood(4, "Vegetable Upma", "fattyliver", "0-20", 140, "1 bowl", "breakfast", "🥄"),
            
            // LUNCH
            createFood(5, "Brown Rice", "fattyliver", "0-20", 180, "1/2 cup", "lunch", "🍚"),
            createFood(6, "Moong Dal", "fattyliver", "0-20", 140, "1 bowl", "lunch", "🍲"),
            createFood(7, "Carrot Poriyal", "fattyliver", "0-20", 90, "1 cup", "lunch", "🥕"),
            createFood(8, "Cucumber Raita", "fattyliver", "0-20", 80, "1 bowl", "lunch", "🥒"),
            
            // SNACKS
            createFood(9, "Papaya", "fattyliver", "0-20", 70, "1 cup", "snacks", "🍈"),
            createFood(10, "Almonds", "fattyliver", "0-20", 160, "6 pcs", "snacks", "🥜"),
            createFood(11, "Boiled Chana", "fattyliver", "0-20", 120, "1/2 cup", "snacks", "🌰"),
            createFood(12, "Green Tea", "fattyliver", "0-20", 0, "1 cup", "snacks", "🍵"),
            
            // DINNER
            createFood(13, "Vegetable Soup", "fattyliver", "0-20", 100, "1 bowl", "dinner", "🥣"),
            createFood(14, "Ragi Roti", "fattyliver", "0-20", 150, "2 pcs", "dinner", "🥙"),
            createFood(15, "Spinach Poriyal", "fattyliver", "0-20", 80, "1 cup", "dinner", "🥬"),
            createFood(16, "Khichdi", "fattyliver", "0-20", 160, "1 bowl", "dinner", "🍲"),
            
            // 🔥 21-40 ADULTS - FATTY LIVER (16 foods)
            // BREAKFAST
            createFood(17, "Oats Idli", "fattyliver", "21-40", 110, "2 pcs", "breakfast", "🥞"),
            createFood(18, "Vegetable Poha", "fattyliver", "21-40", 150, "1 bowl", "breakfast", "🍚"),
            createFood(19, "Moong Dal Cheela", "fattyliver", "21-40", 160, "2 pcs", "breakfast", "🥞"),
            createFood(20, "Fruit Salad", "fattyliver", "21-40", 120, "1 bowl", "breakfast", "🍓"),
            
            // LUNCH
            createFood(21, "Quinoa Rice", "fattyliver", "21-40", 170, "1/2 cup", "lunch", "🍚"),
            createFood(22, "Grilled Fish", "fattyliver", "21-40", 150, "100g", "lunch", "🐟"),
            createFood(23, "Beetroot Poriyal", "fattyliver", "21-40", 110, "1 cup", "lunch", "🥕"),
            createFood(24, "Cabbage Stirfry", "fattyliver", "21-40", 90, "1 cup", "lunch", "🥬"),
            
            // SNACKS
            createFood(25, "Walnuts", "fattyliver", "21-40", 150, "8 pcs", "snacks", "🥜"),
            createFood(26, "Orange", "fattyliver", "21-40", 85, "1 medium", "snacks", "🍊"),
            createFood(27, "Roasted Makhana", "fattyliver", "21-40", 100, "1 cup", "snacks", "🌰"),
            createFood(28, "Green Tea", "fattyliver", "21-40", 0, "1 cup", "snacks", "🍵"),
            
            // DINNER
            createFood(29, "Clear Vegetable Soup", "fattyliver", "21-40", 90, "1 bowl", "dinner", "🥣"),
            createFood(30, "Jowar Roti", "fattyliver", "21-40", 140, "2 pcs", "dinner", "🥙"),
            createFood(31, "French Beans", "fattyliver", "21-40", 110, "1 cup", "dinner", "🌱"),
            createFood(32, "Masoor Dal", "fattyliver", "21-40", 140, "1 bowl", "dinner", "🍲"),
            
            // 🔥 40-60 MIDDLE AGE - FATTY LIVER (16 foods)
            // BREAKFAST
            createFood(33, "Oats Dosa", "fattyliver", "40-60", 130, "1 pc", "breakfast", "🥞"),
            createFood(34, "Vegetable Dalia", "fattyliver", "40-60", 170, "1 bowl", "breakfast", "🥄"),
            createFood(35, "Low Fat Yogurt", "fattyliver", "40-60", 120, "1 bowl", "breakfast", "🥛"),
            createFood(36, "Ragi Java", "fattyliver", "40-60", 140, "1 glass", "breakfast", "☕"),
            
            // LUNCH
            createFood(37, "Millets Rice", "fattyliver", "40-60", 190, "1/2 cup", "lunch", "🍚"),
            createFood(38, "Grilled Chicken", "fattyliver", "40-60", 160, "100g", "lunch", "🍗"),
            createFood(39, "Spinach Curry", "fattyliver", "40-60", 80, "1 bowl", "lunch", "🥬"),
            createFood(40, "Cauliflower Stirfry", "fattyliver", "40-60", 90, "1 cup", "lunch", "🥦"),
            
            // SNACKS
            createFood(41, "Guava", "fattyliver", "40-60", 70, "1 medium", "snacks", "🍈"),
            createFood(42, "Flaxseeds", "fattyliver", "40-60", 110, "1 tbsp", "snacks", "🌰"),
            createFood(43, "Chia Seeds Pudding", "fattyliver", "40-60", 130, "1 bowl", "snacks", "🥄"),
            createFood(44, "Herbal Tea", "fattyliver", "40-60", 0, "1 cup", "snacks", "🍵"),
            
            // DINNER
            createFood(45, "Vegetable Soup", "fattyliver", "40-60", 100, "1 bowl", "dinner", "🥣"),
            createFood(46, "Bajra Roti", "fattyliver", "40-60", 150, "2 pcs", "dinner", "🥙"),
            createFood(47, "Green Beans Poriyal", "fattyliver", "40-60", 110, "1 cup", "dinner", "🌱"),
            createFood(48, "Toor Dal Soup", "fattyliver", "40-60", 130, "1 bowl", "dinner", "🥣"),
            
            // 🔥 60+ SENIORS - FATTY LIVER (16 foods)
            // BREAKFAST
            createFood(49, "Oats Upma", "fattyliver", "60+", 160, "1 bowl", "breakfast", "🥄"),
            createFood(50, "Milk Porridge (Low Fat)", "fattyliver", "60+", 140, "1 cup", "breakfast", "🥛"),
            createFood(51, "Ragi Kanji", "fattyliver", "60+", 130, "1 glass", "breakfast", "☕"),
            createFood(52, "Fruit Puree", "fattyliver", "60+", 100, "1 bowl", "breakfast", "🍓"),
            
            // LUNCH
            createFood(53, "White Rice (Small)", "fattyliver", "60+", 120, "1/3 cup", "lunch", "🍚"),
            createFood(54, "Moong Dal", "fattyliver", "60+", 140, "1 bowl", "lunch", "🍲"),
            createFood(55, "Cabbage Poriyal", "fattyliver", "60+", 90, "1 cup", "lunch", "🥬"),
            createFood(56, "Onion Raita (Low Fat)", "fattyliver", "60+", 60, "1 bowl", "lunch", "🧅"),
            
            // SNACKS
            createFood(57, "Papaya", "fattyliver", "60+", 70, "1 cup", "snacks", "🍈"),
            createFood(58, "Walnuts", "fattyliver", "60+", 150, "6 pcs", "snacks", "🥜"),
            createFood(59, "Puffed Rice", "fattyliver", "60+", 110, "1 cup", "snacks", "🍚"),
            createFood(60, "Buttermilk (Low Fat)", "fattyliver", "60+", 80, "1 glass", "snacks", "🥛"),
            
            // DINNER
            createFood(61, "Clear Soup", "fattyliver", "60+", 80, "1 bowl", "dinner", "🥣"),
            createFood(62, "Ragi Roti (Small)", "fattyliver", "60+", 120, "1 pc", "dinner", "🥙"),
            createFood(63, "Radish Poriyal", "fattyliver", "60+", 50, "1 cup", "dinner", "🥬"),
            createFood(64, "Dal Water", "fattyliver", "60+", 90, "1 bowl", "dinner", "🥣")
        );
        
    public Patient enrollPatient(Patient patient) {
        // Duplicate check
        patientRepository.findByEmail(patient.getEmail())
            .ifPresent(p -> { throw new RuntimeException("Email exists"); });
        patientRepository.findByPhone(patient.getPhone())
            .ifPresent(p -> { throw new RuntimeException("Phone exists"); });
            
        // Password encode pannunga (SecurityConfig la iruntha)
        // patient.setPassword(passwordEncoder.encode(patient.getPassword()));
        
        patient.setCreatedAt(LocalDateTime.now());
        Patient saved = patientRepository.save(patient);
        System.out.println("✅ Patient SAVED: ID=" + saved.getId());
        return saved;
    }
     
    public List<Map<String, Object>> getSmartFoods(String ageGroup, List<String> diseases, String mealTime) {
        System.out.println("🔍 Service: Filtering " + ALL_FOODS.size() + " foods");
        
        List<Map<String, Object>> filtered = ALL_FOODS.stream()
            .filter(food -> matchesAgeGroup(food.get("ageGroup").toString(), ageGroup))
            .filter(food -> matchesDiseases(food.get("disease").toString(), diseases))
            .filter(food -> "all".equalsIgnoreCase(mealTime) || 
                           food.get("mealType").toString().equalsIgnoreCase(mealTime))
            .collect(Collectors.toList());
        
        System.out.println("✅ Filtered: " + filtered.size() + " foods");
        return filtered;
    }
    
    // ✅ ALL HELPER METHODS (Same)
    private boolean matchesAgeGroup(String foodAgeGroup, String patientAgeGroup) {
        if ("0-20".equals(patientAgeGroup)) return true;
        return foodAgeGroup.equals(patientAgeGroup);
    }
    
    // ✅ Disease matching (Single + Multiple)
    private boolean matchesDiseases(String foodDisease, List<String> patientDiseases) {
        if (patientDiseases.isEmpty()) return true; // No disease = all foods
        String foodDiseaseUpper = foodDisease.toUpperCase();
        return patientDiseases.stream()
            .anyMatch(disease -> foodDiseaseUpper.equalsIgnoreCase(disease) || 
                             foodDiseaseUpper.contains(disease.toUpperCase()));
    }
    
    // ✅ CREATE FOOD HELPER (YOUR EXACT FORMAT)
    private Map<String, Object> createFood(int id, String name, String disease, String ageGroup, 
                                         double calories, String quantity, String mealType, String emoji) {
        Map<String, Object> food = new HashMap<>();
        food.put("id", id);
        food.put("name", name);
        food.put("disease", disease);
        food.put("ageGroup", ageGroup);
        food.put("calories", calories);
        food.put("quantity", quantity);
        food.put("mealType", mealType);
        food.put("emoji", emoji);
        return food;
    }
    
    // OLD METHODS (Keep working)
    public Patient savePatient(Patient patient) {
        // ✅ FIXED - Phone check remove pannu!
        if (patient.getId() == null) {
            patient.setCreatedAt(LocalDateTime.now());
        }
        
        Patient saved = patientRepository.save(patient);
        System.out.println("💾 SAVED: ID=" + saved.getId() + ", Diseases=" + saved.getDiseases());
        return saved;
    }

    public List<Map<String, Object>> getFoodsByDisease(String disease) {
        return getSmartFoods("21-40", List.of(disease), "breakfast");
    }
    
   
    
    public Feedback saveFeedback(Feedback feedback) {
        feedback.setDate(LocalDateTime.now());
        return feedbackRepository.save(feedback);
    }
    
    
    @GetMapping("/foods")
    public List<Map<String, Object>> getFoods(
        @RequestParam String ageGroup,
        @RequestParam("diseases") List<String> diseases,
        @RequestParam(defaultValue = "all") String mealTime) {
        
        return getSmartFoods(ageGroup, diseases, mealTime);
    }

    public List<Patient> getAllPatients() {
        System.out.println("📊 Fetching all patients... Count: " + patientRepository.count());
        List<Patient> patients = patientRepository.findAll();
        System.out.println("✅ Found " + patients.size() + " patients");
        return patients;
    }

    // 🔥 FIX 2: getLatestPatient()
    public Patient getLatestPatient() {
        try {
            // 🔥 FIX: LATEST ID patient get pannu (ID=11)
            Optional<Patient> latest = patientRepository.findTopByOrderByIdDesc();
            if (latest.isPresent()) {
                Patient patient = latest.get();
                System.out.println("✅ LATEST patient: ID=" + patient.getId() + ", Name=" + patient.getName());
                return patient;
            }
            System.out.println("❌ No patients found!");
            return null;
        } catch (Exception e) {
            System.err.println("❌ getLatestPatient ERROR: " + e.getMessage());
            return null;
        }
    }


    // 🔥 FIX 3: getPatientById()
    public Patient getPatientById(Long id) {
        return patientRepository.findById(id).orElse(null);
    }

   
}

