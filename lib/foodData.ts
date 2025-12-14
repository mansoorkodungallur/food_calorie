
export interface FoodItem {
  id: string;
  name: string;
  calories: number;
  servingSize: number;
  servingUnit: string;
  category: string;
}

export const foodDatabase: FoodItem[] = [
  // Fast Food
  { id: '1', name: 'Big Mac', calories: 563, servingSize: 1, servingUnit: 'burger', category: 'Fast Food' },
  { id: '2', name: 'Pizza Slice (Cheese)', calories: 285, servingSize: 1, servingUnit: 'slice', category: 'Fast Food' },
  { id: '3', name: 'French Fries (Medium)', calories: 365, servingSize: 117, servingUnit: 'g', category: 'Fast Food' },
  { id: '4', name: 'Cheeseburger', calories: 303, servingSize: 1, servingUnit: 'burger', category: 'Fast Food' },
  { id: '5', name: 'Chicken Nuggets (6pc)', calories: 270, servingSize: 6, servingUnit: 'pieces', category: 'Fast Food' },
  { id: '6', name: 'Taco (Beef)', calories: 170, servingSize: 1, servingUnit: 'taco', category: 'Fast Food' },

  // Home Cooked
  { id: '10', name: 'Rice (White, Cooked)', calories: 130, servingSize: 100, servingUnit: 'g', category: 'Home Cooked' },
  { id: '11', name: 'Pasta (Cooked)', calories: 131, servingSize: 100, servingUnit: 'g', category: 'Home Cooked' },
  { id: '12', name: 'Grilled Chicken Breast', calories: 165, servingSize: 100, servingUnit: 'g', category: 'Home Cooked' },
  { id: '13', name: 'Salmon (Baked)', calories: 206, servingSize: 100, servingUnit: 'g', category: 'Home Cooked' },
  { id: '14', name: 'Boiled Egg', calories: 78, servingSize: 1, servingUnit: 'large egg', category: 'Home Cooked' },

  // Snacks
  { id: '20', name: 'Potato Chips', calories: 152, servingSize: 28, servingUnit: 'g', category: 'Snacks' },
  { id: '21', name: 'Chocolate Chip Cookie', calories: 78, servingSize: 1, servingUnit: 'cookie', category: 'Snacks' },
  { id: '22', name: 'Almonds', calories: 164, servingSize: 28, servingUnit: 'g', category: 'Snacks' },
  { id: '23', name: 'Donut (Glazed)', calories: 253, servingSize: 1, servingUnit: 'donut', category: 'Snacks' },

  // Beverages
  { id: '30', name: 'Coca-Cola (Can)', calories: 140, servingSize: 355, servingUnit: 'ml', category: 'Beverages' },
  { id: '31', name: 'Orange Juice', calories: 112, servingSize: 248, servingUnit: 'ml', category: 'Beverages' },
  { id: '32', name: 'Coffee (Black)', calories: 2, servingSize: 237, servingUnit: 'ml', category: 'Beverages' },
  { id: '33', name: 'Latte (Medium)', calories: 190, servingSize: 473, servingUnit: 'ml', category: 'Beverages' },

  // Fruits & Vegetables
  { id: '40', name: 'Apple', calories: 95, servingSize: 1, servingUnit: 'medium apple', category: 'Fruits & Vegetables' },
  { id: '41', name: 'Banana', calories: 105, servingSize: 1, servingUnit: 'medium banana', category: 'Fruits & Vegetables' },
  { id: '42', name: 'Broccoli', calories: 55, servingSize: 100, servingUnit: 'g', category: 'Fruits & Vegetables' },
  { id: '43', name: 'Avocado', calories: 240, servingSize: 1, servingUnit: 'medium avocado', category: 'Fruits & Vegetables' },
  { id: '44', name: 'Caesar Salad', calories: 360, servingSize: 1, servingUnit: 'bowl', category: 'Home Cooked' }, // From appendix
];
