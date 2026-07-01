body {
  margin: 0;
  font-family: Georgia, serif;
  background: #faf8f5;
  color: #1f1f1f;
  line-height: 1.6;
}

.container {
  width: 90%;
  max-width: 1000px;
  margin: auto;
}

header {
  padding: 20px 0;
  border-bottom: 1px solid #e6e6e6;
}

.logo {
  font-size: 22px;
}

nav {
  float: right;
}

nav a {
  margin-left: 20px;
  text-decoration: none;
  color: #333;
}

.hero {
  padding: 80px 0;
  text-align: center;
}

.hero h2 {
  font-size: 36px;
  max-width: 700px;
  margin: auto;
}

.hero p {
  margin-top: 15px;
  color: #555;
}

.btn {
  display: inline-block;
  margin-top: 20px;
  padding: 10px 20px;
  background: #1f1f1f;
  color: white;
  text-decoration: none;
}

section {
  padding: 60px 0;
}

h3 {
  margin-bottom: 20px;
}

.card {
  background: white;
  padding: 20px;
  border: 1px solid #e6e6e6;
  margin-bottom: 15px;
}

.grid {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 15px;
}

form {
  display: flex;
  gap: 10px;
  margin-top: 10px;
}

input {
  padding: 10px;
  flex: 1;
}

button {
  padding: 10px 20px;
  background: #1f1f1f;
  color: white;
  border: none;
}

footer {
  text-align: center;
  padding: 30px;
  border-top: 1px solid #e6e6e6;
  font-size: 14px;
}

/* Mobile */
@media (max-width: 768px) {
  .grid {
    grid-template-columns: 1fr;
  }

  nav {
    float: none;
    text-align: center;
    margin-top: 10px;
  }

  .hero h2 {
    font-size: 28px;
  }
}
