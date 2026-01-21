package org.joonzis.controller;

import java.text.DateFormat;
import java.util.Date;
import java.util.Locale;

import org.joonzis.dto.StudentDTO;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.stereotype.Controller;
import org.springframework.ui.Model;
import org.springframework.web.bind.annotation.ModelAttribute;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestMethod;
import org.springframework.web.bind.annotation.RequestParam;

/**
 * Handles requests for the application home page.
 */
@Controller
public class HomeController {
	
	private static final Logger logger = LoggerFactory.getLogger(HomeController.class);
	
	// @RequestMapping : url-mapping
	// 메소드를 대상으로 어노테이션을 붙인다.
	// value="/" : 컨텍스트 패스를 의미, 서버:포트번호/디폴트패키지
	// method = RequestMethod.GET : get/post 방식
	@RequestMapping(value="/", method=RequestMethod.GET)
	public String home(Locale locale, Model model) {
		logger.info("Welcome home! The client locale is {}.", locale);
		
		Date date = new Date();
		DateFormat dateFormat = DateFormat.getDateTimeInstance(DateFormat.LONG, DateFormat.LONG, locale);
		
		String formattedDate = dateFormat.format(date);
		
		model.addAttribute("serverTime", formattedDate );
		
		return "member/input";
	}
	
	// @RequestParam : 리퀘스트를 통해 파라미터를 받아서 변수에 저장
	// Model model : 데이터를 저장해서 이동하기 위한 객체
	// => request.setAttribute == model.addAttribute
	@RequestMapping(value="member/result", method=RequestMethod.POST)
	public String login(@RequestParam("id") String id, @RequestParam("pw") String pw, Model model) {
		model.addAttribute("id", id);
		model.addAttribute("pw", pw);
		return "member/output";
	}
	
	// 주소(url)에 http://localhost:8080/a/b/c/d/e를 입력 시 view01.jsp로 이동
	// @RequestMapping에 value 생략 가능
	// * 단일 속성을 사용할 때에만 (value, method 같이 사용 시, 생략 불가능)
	@RequestMapping("/a/b/c/d/e")
	public String goView01() {
		//1. 리턴타입 : 뷰(view)를 리턴하기 때문에 언제나 String
		//2. 메소드명 : goView01은 아무런 의미가 없다 (메소드 끼리 이름만 다르면 된다.)
		//3. 리턴 : "/view01", "view01"의 차이점은 없다.
		return "/view01";
	}
	
	@RequestMapping("admin/view02")
	public String goView02(Model model) {
		model.addAttribute("id", "admin");
		model.addAttribute("pw", "1234");
		return "admin/view02";
	}
	
	//public void goIndex()
	//요청 index return index 와 같이 같다면, 리턴 타입을 무시하고 void처리 해도 된다. 
	@RequestMapping("index")
	public String goIndex(Model model) {
		return "index";
	}
	
	@RequestMapping(value="v01", method=RequestMethod.POST)
	public String goResult1(@RequestParam("name") String name,
							@RequestParam("dept") String dept,
							@RequestParam("gradeNo") String gradeNo,
							@RequestParam("classNo") String classNo,
							Model model) {
		
		model.addAttribute("name", name);
		model.addAttribute("dept", dept);
		model.addAttribute("gradeNo", gradeNo);
		model.addAttribute("classNo", classNo);
		return "result";		
	}
	
	/**
	 * StudentDTO dto가 처음부터 깡그리 다 수집해서
	 * @ModelAttribute("s") -> 즉, s라는 key형태로 model에 담고
	 * result.jsp에서 s.name 형태로 꺼내 쓰는 느낌
	 */
	@RequestMapping(value="v02", method=RequestMethod.POST)
	public String goResult2(@ModelAttribute("s") StudentDTO dto) { //Spring이 자동으로 HTTP 요청 파라미터 수집
																   //StudentDTO 객체 생성 및 setter 호출 -> Data Binding
																   //model.addAttribute("s", dto); 자동 실행
		return "result";
	}
	
}
