export const apiUrl = 'http://localhost:8000/api'

export const adminToken = () => {
    const data = JSON.parse(localStorage.getItem('adminInfo'));
    return data.token;
}

export const userToken = () => {
    const res = JSON.parse(localStorage.getItem('userInfo'));
    return res.token;
}

// export const adminToken = () => {
//     try {
//         const data = localStorage.getItem("adminInfo");

//         if (!data) return null;   // ⛔ admin not logged in

//         const admin = JSON.parse(data);

//         return admin?.token || null;  // ⛔ token missing
//     } catch (error) {
//         console.error("Error reading admin token:", error);
//         return null;
//     }
// };


// export const userToken = () => {
//     try {
//         const data = localStorage.getItem("user");

//         if (!data) return null;   // ⛔ No user stored → return null safely

//         const user = JSON.parse(data);

//         return user?.token || null;  // ⛔ No token → return null
//     } catch (error) {
//         console.error("Error reading user token:", error);
//         return null;
//     }
// };

export const STRIPE_PUBLIC_KEY = 'pk_test_51Rjweh2ej6IJ8ruOVqYBteQRiG8bAybiigsjCVeRl4XoLVqzdZFFNPr1tcHIZujLsu6FbSNLl1eTgQ23dK00oXGX00RhnBk6qX';
