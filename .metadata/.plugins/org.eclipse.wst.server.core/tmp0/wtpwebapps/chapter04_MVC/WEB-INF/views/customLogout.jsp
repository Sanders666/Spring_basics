<%@ page language="java" contentType="text/html; charset=UTF-8"
    pageEncoding="UTF-8"%>

<!DOCTYPE html>
<html>
<head>
<meta charset="UTF-8">
<title>로그아웃</title>
<link rel="stylesheet" type="text/css" href="/resources/css/login.css">
</head>
<body>

<div class="container">
    <h2>로그아웃</h2>
    <p>정상적으로 로그아웃되었습니다.</p>
    <form action="/customLogout" method="post">
        <button type="submit">로그아웃</button>
    </form>
</div>

</body>
</html>
