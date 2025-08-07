
        // Générateur de cocktails
        const cocktails = [
            {
                name: "Gin Fizz",
                base: "gin",
                flavor: "sour",
                ingredients: ["4.5 cl de gin", "3 cl de jus de citron", "1 cl de sirop de sucre", "Eau gazeuse"],
                preparation: "Dans un shaker, mélangez le gin, le jus de citron et le sirop de sucre avec des glaçons. Shakez vigoureusement. Versez dans un verre haut sans les glaçons. Complétez avec de l'eau gazeuse."
            },
            {
                name: "Mojito",
                base: "rhum",
                flavor: "fruity",
                ingredients: ["4 cl de rhum blanc", "3 quartiers de citron vert", "2 cuillères à café de sucre de canne", "6-8 feuilles de menthe fraîche", "Eau gazeuse"],
                preparation: "Dans un verre, écrasez légèrement les quartiers de citron avec la menthe et le sucre. Ajoutez le rhum et des glaçons. Complétez avec de l'eau gazeuse. Mélangez délicatement."
            },
            {
                name: "Margarita",
                base: "tequila",
                flavor: "sour",
                ingredients: ["5 cl de tequila", "2 cl de triple sec", "3 cl de jus de citron vert", "Sel (pour le bord du verre)"],
                preparation: "Humidifiez le bord d'un verre à margarita et trempez-le dans du sel. Dans un shaker, mélangez tous les ingrédients avec des glaçons. Shakez et versez dans le verre avec de nouveaux glaçons."
            },
            {
                name: "Old Fashioned",
                base: "whisky",
                flavor: "bitter",
                ingredients: ["4.5 cl de whisky bourbon", "1 morceau de sucre", "2 traits d'angostura", "Zeste d'orange"],
                preparation: "Dans un verre old fashioned, déposez le sucre et arrosez-le de bitters. Ajoutez une cuillère à café d'eau et mélangez jusqu'à dissolution. Ajoutez le whisky et des glaçons. Mélangez. Décorer avec le zeste d'orange."
            },
            {
                name: "Cosmopolitan",
                base: "vodka",
                flavor: "fruity",
                ingredients: ["4 cl de vodka citron", "1.5 cl de triple sec", "3 cl de jus de cranberry", "1.5 cl de jus de citron vert"],
                preparation: "Shakez tous les ingrédients avec des glaçons. Filtrez dans un verre à cocktail refroidi. Décorez avec un zeste de citron vert."
            }
        ];

        document.getElementById('generate-btn').addEventListener('click', function() {
            const baseAlcohol = document.getElementById('base-alcohol').value;
            const flavor = document.getElementById('flavor').value;
            
            let filteredCocktails = cocktails;
            
            if (baseAlcohol !== 'any') {
                filteredCocktails = filteredCocktails.filter(cocktail => cocktail.base === baseAlcohol);
            }
            
            if (flavor !== 'any') {
                filteredCocktails = filteredCocktails.filter(cocktail => cocktail.flavor === flavor);
            }
            
            if (filteredCocktails.length === 0) {
                filteredCocktails = cocktails; // Si aucun résultat, on affiche tous les cocktails
            }
            
            const randomCocktail = filteredCocktails[Math.floor(Math.random() * filteredCocktails.length)];
            
            const resultDiv = document.getElementById('cocktail-result');
            resultDiv.innerHTML = `
                <h3>${randomCocktail.name}</h3>
                <p><strong>Ingrédients :</strong></p>
                <ul>
                    ${randomCocktail.ingredients.map(ing => `<li>${ing}</li>`).join('')}
                </ul>
                <p><strong>Préparation :</strong></p>
                <p>${randomCocktail.preparation}</p>
            `;
            
            resultDiv.style.display = 'block';
            
            // Scroll vers le résultat
            resultDiv.scrollIntoView({ behavior: 'smooth' });
        });

        // Animation au scroll
        window.addEventListener('scroll', function() {
            const nav = document.querySelector('nav');
            if (window.scrollY > 100) {
                nav.style.backgroundColor = 'rgba(10, 10, 10, 0.95)';
            } else {
                nav.style.backgroundColor = 'rgba(10, 10, 10, 0.9)';
            }
        });