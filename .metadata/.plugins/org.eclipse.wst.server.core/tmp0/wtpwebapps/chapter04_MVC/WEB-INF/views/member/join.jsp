<%@ page language="java" contentType="text/html; charset=UTF-8"
    pageEncoding="UTF-8"%>
<%@ taglib uri="http://java.sun.com/jsp/jstl/core" prefix="c" %>

<!DOCTYPE html>
<html>
<head>
<meta charset="UTF-8">
<title>회원가입</title>
<link rel="stylesheet" type="text/css" href="/resources/css/join.css">
</head>
<body>

<div class="container">
    <h2>회원가입</h2>

	<c:if test="${not empty errorMsg}">
    	<div class="error">${errorMsg}</div>
	</c:if>
	
    <form action="/member/join" method="post">
        <input type="text" name="userId" placeholder="아이디" required>
        <input type="password" name="userPw" placeholder="비밀번호" required>
        <input type="text" name="userName" placeholder="이름" required>
        <button type="submit">가입</button>
    </form>
    
    <div class="switch-page">
        <p>이미 계정이 있으신가요? 
            <a href="/customLogin">로그인</a>
        </p>
    </div>
    
</div>

<script type="text/javascript" src="/resources/js/join.js"></script>
</body>
</html>
