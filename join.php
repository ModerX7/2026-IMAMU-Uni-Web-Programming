<?php
$errors = [];
$submitted = false;

$name = "";
$email = "";
$topic = "";

if ($_SERVER["REQUEST_METHOD"] === "POST") {
    $name = trim($_POST["name"] ?? "");
    $email = trim($_POST["email"] ?? "");
    $topic = trim($_POST["topic"] ?? "");

    if ($name === "") {
        $errors[] = "Please enter your name.";
    }

    if ($email === "") {
        $errors[] = "Please enter your email.";
    }

    if ($topic === "") {
        $errors[] = "Please enter what group or resource you want.";
    }

    if (empty($errors)) {
        $submitted = true;
    }
}
?>
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Group For Study | Join Us</title>
    <link rel="stylesheet" href="style.css">
</head>
<body>

    <header>
        <nav class="navbar">
            <h2 class="logo">Group For Study</h2>
            <ul class="nav-links">
                <li><a href="index.html">Home</a></li>
                <li><a href="resources.html">Resources</a></li>
                <li><a href="groups.html">Study Groups</a></li>
                <li><a href="join.php" class="active">Join Us</a></li>
                <li><a href="about.html">About</a></li>
            </ul>
        </nav>
    </header>

    <main>
        <section class="page-header">
            <h1>Join Us</h1>
            <p>Send a request to join a study group or suggest a study resource.</p>
        </section>

        <section class="form-section">
            <div class="form-container">

                <?php if (!empty($errors)): ?>
                    <div class="alert alert-error">
                        <h3>Missing Information</h3>
                        <ul>
                            <?php foreach ($errors as $error): ?>
                                <li><?php echo htmlspecialchars($error); ?></li>
                            <?php endforeach; ?>
                        </ul>
                    </div>
                <?php endif; ?>

                <?php if ($submitted): ?>
                    <div class="alert alert-success">
                        <h3>Request Sent</h3>
                        <p><strong>Name:</strong> <?php echo htmlspecialchars($name); ?></p>
                        <p><strong>Email:</strong> <?php echo htmlspecialchars($email); ?></p>
                        <p><strong>Request:</strong> <?php echo htmlspecialchars($topic); ?></p>
                        <a href="join.php" class="btn" style="margin-top: 15px;">Send Another</a>
                    </div>
                <?php else: ?>
                    <form action="join.php" method="POST" novalidate>
                        <div class="form-group">
                            <label for="name">Full Name</label>
                            <input type="text" id="name" name="name" value="<?php echo htmlspecialchars($name); ?>">
                        </div>

                        <div class="form-group">
                            <label for="email">Student Email</label>
                            <input type="email" id="email" name="email" value="<?php echo htmlspecialchars($email); ?>">
                        </div>

                        <div class="form-group">
                            <label for="topic">Study Group or Resource</label>
                            <textarea id="topic" name="topic" rows="4"><?php echo htmlspecialchars($topic); ?></textarea>
                        </div>

                        <button type="submit" class="btn submit-btn">Submit</button>
                    </form>
                <?php endif; ?>

            </div>
        </section>
    </main>

    <footer>
        <p>© 2026 Group For Study. Built for students, by students.</p>
    </footer>

</body>
</html>