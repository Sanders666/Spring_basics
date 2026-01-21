<%@ page language="java" contentType="text/html; charset=UTF-8" pageEncoding="UTF-8"%>
<%@ taglib prefix="c" uri="http://java.sun.com/jsp/jstl/core" %>
<!DOCTYPE html>
<html>
<head>
    <meta charset="UTF-8">
    <title>게시글 수정 & 삭제</title>
</head>
<body>
    <jsp:include page="../layout/header.jsp"/>

    <div class="page-header">
        <h1>게시글 수정 & 삭제</h1>
    </div>

    <div class="panel-body">
        <form method="POST">
            <table>
                <tbody>
                    <tr>
                        <th>글 번호</th>
                        <td><input type="text" name="bno" value="${bvo.bno}" readonly></td>
                    </tr>
                    <tr>
                        <th>제목</th>
                        <td><input type="text" name="title" value="${bvo.title}"></td>
                    </tr>
                    <tr>
                        <th>작성자</th>
                        <td><input type="text" name="writer" value="${bvo.writer}" readonly></td>
                    </tr>
                    <tr>
                        <th>내용</th>
                        <td>
                            <textarea rows="10" cols="76" name="content">${bvo.content}</textarea>
                        </td>
                    </tr>
                </tbody>
            </table>

            <!-- 파일 첨부 영역 -->
            <div class="file-container">
                <div class="file-header">
                    <div class="file-title">
                        <a>파일 첨부</a>
                    </div>
                </div>
                <div class="file-body">
                    <div class="uploadDiv">
                        <input type="file" name="uploadFile" multiple>
                    </div>
                    <div class="uploadResult">
                        <ul>
                            <%-- 기존 DB 첨부파일 초기 화면 출력 --%>
                            <c:forEach var="attach" items="${bvo.attachList}" varStatus="status">
                                <li data-uuid="${attach.uuid}" data-path="${attach.uploadPath}" data-filename="${attach.fileName}">
                                    ${attach.fileName}
                                    <span data-file="${attach.uploadPath}/${attach.uuid}_${attach.fileName}"> X </span>
                                </li>
                            </c:forEach>
                        </ul>
                    </div>
                </div>
            </div>
        </form>

        <div class="panel-body-btns">
            <button type="button" class="btn btn-sec" id="modifyBtn">수정</button>
            <button type="button" class="btn btn-thi" id="removeBtn">삭제</button>
            <button type="button" class="btn btn-fir" id="indexBtn">목록으로 이동</button>
        </div>
    </div>

    <jsp:include page="../layout/footer.jsp"/>

    <script type="text/javascript" src="/resources/js/upload.js"></script>
    <script type="text/javascript" src="/resources/js/modify.js"></script>
</body>
</html>
