import type { Recipe } from "../types/recipe";

export const recipes: Recipe[] = [
    {
        id: "1",
        title: "Spicy Chicken Wings",
        category: "meat",
        description: "Delicious spicy chicken wings with a crispy exterior and juicy interior.",
        image: "/images/recipe1.png",    
        cookingTime: 20,
        servings: 4,
        ingredients: [
            "1 lb chicken wings",
            "1 cup all-purpose flour",
            "1 tsp salt",
            "1 tsp black pepper",
            "1 cup vegetable oil"
        ],
        instructions: [
            "Preheat the oven to 400°F (200°C).",
            "In a large bowl, mix the flour, salt, and pepper.",
            "Dredge the chicken wings in the flour mixture.",
            "Heat the vegetable oil in a deep fryer or large pot to 375°F (190°C).",
            "Fry the chicken wings for 8-10 minutes until golden brown.",
            "Remove from the oil and drain on paper towels."
        ]
    },
    {
        id: "2",
        title: "Vegan Buddha Bowl",
        category: "vegan",
        description: "A healthy and delicious vegan Buddha bowl packed with colorful vegetables and grains.",
        image: "/images/recipe2.png",
        cookingTime: 25,
        servings: 2,
        ingredients: [
            "1 cup quinoa",
            "1 cup mixed vegetables",
            "1/2 cup hummus",
            "1/4 cup tahini",
            "1 tbsp lemon juice"
        ],
        instructions: [
            "Cook the quinoa according to package instructions.",
            "Chop the mixed vegetables into bite-sized pieces.",
            "In a small bowl, whisk together the tahini and lemon juice.",
            "Spread the cooked quinoa on a plate.",
            "Top with the mixed vegetables and drizzle with the tahini dressing.",
            "Serve immediately."
        ]
    },
    {
        id: "3",
        title: "Chocolate Lava Cake",
        category: "dessert",
        description: "A rich and decadent chocolate cake with a molten center.",
        image: "/images/recipe3.png",
        cookingTime: 15,
        servings: 4,
        ingredients: [
            "1 cup all-purpose flour",
            "1/2 cup cocoa powder",
            "1 tsp baking powder",
            "1/2 tsp salt",
            "1/2 cup butter",
            "3/4 cup sugar",
            "2 eggs",
            "1 tsp vanilla extract",
            "1/2 cup milk",
            "1/2 cup dark chocolate chips"
        ],
        instructions: [
            "Preheat the oven to 375°F (190°C).",
            "Grease a 9-inch square baking pan.",
            "In a medium bowl, whisk together the flour, cocoa powder, baking powder, and salt.",
            "In a large bowl, cream the butter and sugar until light and fluffy.",
            "Add the eggs one at a time, then stir in the vanilla extract.",
            "Alternately add the flour mixture and milk to the butter mixture, beginning and ending with the flour mixture.",
            "Fold in the chocolate chips.",
            "Pour the batter into the prepared pan.",
            "Bake for 12-15 minutes until a toothpick inserted into the center comes out with moist crumbs.",
            "Let cool for 5 minutes before serving."
        ]
    },
    {
        id: "4",
        title: "Avocado Toast",
        category: "breakfast",
        description: "A simple and healthy breakfast option with creamy avocado and whole grain bread.",
        image: "/images/recipe4.png",
        cookingTime: 5,
        servings: 1,
        ingredients: [
            "1 slice whole grain bread",
            "1/2 ripe avocado",
            "1 tbsp lemon juice",
            "Salt and pepper to taste"
        ],
        instructions: [
            "Toast the bread until golden brown.",
            "Cut the avocado in half and remove the pit.",
            "Scoop the avocado into a small bowl and mash it with the lemon juice, salt, and pepper.",
            "Spread the avocado mixture on the toasted bread.",
            "Serve immediately."
        ]
    },
    {
        id: "5",
        title: "Chocolate Chip Cookies",
        category: "chocolate",
        description: "Classic chocolate chip cookies that are crispy on the outside and chewy on the inside.",
        image: "/images/recipe5.png",
        cookingTime: 12,
        servings: 24,
        ingredients: [
            "2 1/4 cups all-purpose flour",
            "1 tsp baking soda",
            "1 tsp salt",
            "1 cup butter, softened",
            "3/4 cup granulated sugar",
            "3/4 cup brown sugar",
            "2 large eggs",
            "2 tsp vanilla extract",
            "2 cups chocolate chips"
        ],
        instructions: [
            "Preheat the oven to 375°F (190°C).",
            "In a small bowl, whisk together the flour, baking soda, and salt.",
            "In a large bowl, cream the butter and both sugars until light and fluffy.",
            "Add the eggs one at a time, then stir in the vanilla extract.",
            "Gradually add the flour mixture to the butter mixture, mixing until just combined.",
            "Stir in the chocolate chips.",
            "Drop rounded tablespoons of dough onto ungreased baking sheets.",
            "Bake for 9-11 minutes until golden brown.",
            "Let cool on the baking sheet for 2 minutes before transferring to a wire rack."
        ]
    }, 
    {
        id: "6",
        title: "Berry Smoothie",
        category: "breakfast",
        description: "A refreshing and healthy smoothie packed with antioxidants and vitamins.",
        image: "/images/recipe6.png",
        cookingTime: 5,
        servings: 1,
        ingredients: [
            "1 cup mixed berries",
            "1 banana",
            "1 cup almond milk",
            "1 tbsp honey"
        ],
        instructions: [
            "Place all ingredients in a blender.",
            "Blend until smooth and creamy.",
            "Pour into a glass and serve immediately."
        ]
    }
];