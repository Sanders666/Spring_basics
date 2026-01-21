<%@ page language="java" contentType="text/html; charset=UTF-8"
    pageEncoding="UTF-8"%>
<%@ taglib uri="http://java.sun.com/jsp/jstl/core" prefix="c" %>

<!DOCTYPE html>
<html>
<head>
<meta charset="UTF-8">
<title>로그인</title>
<link rel="stylesheet" type="text/css" href="/resources/css/login.css">
</head>
<body>

<div class="container">
    <h2>로그인</h2>

    <c:if test="${not empty error}">
        <p class="error">${error}</p>
    </c:if>
    <c:if test="${not empty logout}">
        <p class="info">${logout}</p>
    </c:if>

    <form action="/login" method="post">
        <input type="text" name="username" placeholder="아이디" required>
        <input type="password" name="password" placeholder="비밀번호" required>
        
        <div class="checkbox">
            <input type="checkbox" name="remember-me" id="remember">
            <label for="remember">자동 로그인</label>
        </div>
        
        <button type="submit">로그인</button>
    </form>
    
    <div class="switch-page">
        <p>계정이 없으신가요? 
            <a href="/member/join">회원가입</a>
        </p>
    </div>
    
</div>

</body>
</html>
