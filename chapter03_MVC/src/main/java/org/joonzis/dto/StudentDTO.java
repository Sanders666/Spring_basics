package org.joonzis.dto;

import lombok.AllArgsConstructor;
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;

@NoArgsConstructor //기본 생성자
@AllArgsConstructor //풀 생성자
@Getter
@Setter
//@Data: @Getter/@Setter, @ToString, @EqualsAndHashCode, @RequiredArgsConstructor
//자동완성 안하고  lombok쓰는 이유 필드 명 바뀌면 다 수정하기 힘들기 때문
public class StudentDTO {
	private String name;
	private String dept;
	private int gradeNo;
	private int classNo;
	
}
