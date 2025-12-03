// 1. قاعدة بيانات المنتجات (تم التخصص: ساعات، كاميرات، سماعات)
const products = [
    { 
        id: 1, 
        name: "سماعة Sony مانعة للضوضاء", 
        price: 8500, 
        img: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=60" 
    },
    { 
        id: 2, 
        name: "كاميرا Canon احترافية", 
        price: 25000, 
        img: "https://images.unsplash.com/photo-1516035069371-29a1b244cc32?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=60" 
    },
    { 
        id: 3, 
        name: "ساعة Apple Watch Ultra", 
        price: 32000, 
        img: "https://images.unsplash.com/photo-1546868871-7041f2a55e12?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=60" 
    },
    { 
        id: 4, 
        name: "سماعة AirPods Max", 
        price: 22000, 
        img: "https://images.unsplash.com/photo-1628202926206-c63a34b1618f?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=60" 
    },
    { 
        id: 5, 
        name: "كاميرا Fujifilm فورية", 
        price: 5500, 
        img: "https://images.unsplash.com/photo-1526170375885-4d8ecf77b99f?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=60" 
    },
    { 
        id: 6, 
        name: "ساعة ذكية كلاسيك", 
        price: 4500, 
        img: "https://images.unsplash.com/photo-1508685096489-7aacd43bd3b1?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=60" 
    },
];

// 2. دالة عرض المنتجات (تشتغل فقط في صفحة المتجر)
const productsGrid = document.getElementById("products-grid");
if (productsGrid) {
    products.forEach(product => {
        productsGrid.innerHTML += `
            <div class="card">
                <img src="${product.img}" alt="${product.name}">
                <h3>${product.name}</h3>
                <p class="price">${product.price.toLocaleString()} جنية</p>
                <button class="btn" onclick="addToCart(${product.id})">أضف للسلة</button>
            </div>
        `;
    });
}

// 3. دالة الإضافة للسلة
function addToCart(id) {
    let cart = JSON.parse(localStorage.getItem("cart")) || [];
    const product = products.find(p => p.id === id);
    
    // إضافة المنتج للسلة
    cart.push(product);
    localStorage.setItem("cart", JSON.stringify(cart));
    
    // إظهار رسالة الإشعار الجميلة
    showNotification(`تم إضافة "${product.name}" للسلة بنجاح!`);
}

// 4. دالة عرض السلة
const cartTable = document.getElementById("cart-items");
const totalPriceEl = document.getElementById("total-price");

if (cartTable) {
    let cart = JSON.parse(localStorage.getItem("cart")) || [];
    let total = 0;

    cartTable.innerHTML = "";
    if(cart.length === 0) {
        cartTable.innerHTML = "<tr><td colspan='3' style='text-align:center;'>السلة فارغة</td></tr>";
    }

    cart.forEach((item, index) => {
        total += item.price;
        cartTable.innerHTML += `
            <tr>
                <td><img src="${item.img}" style="width:50px; height:50px; object-fit:cover; border-radius:5px; vertical-align:middle; margin-left:10px;"> ${item.name}</td>
                <td>${item.price.toLocaleString()} جنية</td>
                <td><button onclick="removeFromCart(${index})" class="delete-btn">حذف</button></td>
            </tr>
        `;
    });

    totalPriceEl.innerText = total.toLocaleString();
}

// 5. دالة الحذف من السلة
function removeFromCart(index) {
    let cart = JSON.parse(localStorage.getItem("cart"));
    cart.splice(index, 1);
    localStorage.setItem("cart", JSON.stringify(cart));
    location.reload(); 
}

// 6. دالة الإشعار (Notification Toast)
function showNotification(message) {
    let notification = document.createElement("div");
    notification.className = "notification-toast show";
    notification.innerText = message;

    document.body.appendChild(notification);

    setTimeout(() => {
        notification.className = notification.className.replace("show", "");
        setTimeout(() => { document.body.removeChild(notification); }, 500);
    }, 3000);
}