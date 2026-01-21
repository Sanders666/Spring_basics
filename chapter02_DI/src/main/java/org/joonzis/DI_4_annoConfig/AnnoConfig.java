package org.joonzis.DI_4_annoConfig;

import java.util.HashSet;
import java.util.Set;

import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;

/**
 * STS3 버전에서 해당 프로젝트를 실행할 때
 * 프록시 기반 기능(AOP, Lazy Loading 등)을 위해 CGLIB 라이브러리가 필요하므로 추가.
 *
 * Maven 프로젝트의 pom.xml에 아래 의존성을 추가해야함:
 *
 * <dependency>
 *     <groupId>cglib</groupId>
 *     <artifactId>cglib</artifactId>
 *     <version>2.2.2</version>
 * </dependency>
 *
 * 참고:
 * - CGLIB은 런타임에 클래스의 바이트코드를 조작하여 프록시 객체를 생성하는 라이브러리임.
 * - Spring 프레임워크에서 인터페이스가 없는 클래스에 대해 프록시를 만들 때 사용됨.
 * - 최신 환경에서는 더 안정적인 버전(예: 3.x 이상)을 사용하는 것이 권장됨.
 */

//applicationContext와 같은 역할을 하는 자바 클래스 (컨테이너가 됌)
@Configuration 
public class AnnoConfig {
	//Bean을 만드는 메소드
	@Bean	
	public Person human1() {
		Set<String> hobbies = new HashSet<String>();
		hobbies.add("여행");
		hobbies.add("낚시");
		hobbies.add("독서");
		
		Person person = new Person();
		person.setName("김씨");
		person.setAge(10);
		person.setHobbies(hobbies);
		
		return person;
	}
	
	//<bean id="human2" class="org.joonzis.DI_4.Person"></bean>
	@Bean(name="human2")
	public Person abc() {
		Set<String> hobbies = new HashSet<String>();
		hobbies.add("잠자기");
		hobbies.add("먹기");
		hobbies.add("싸기");
		
		Person person = new Person();
		person.setName("박씨");
		person.setAge(20);
		person.setHobbies(hobbies);
		
		return person;
	}
	
	@Bean
	public PersonInfo pInfo() {
		Set<String> hobbies = new HashSet<String>();
		hobbies.add("게임");
		hobbies.add("달리기");
		hobbies.add("웨이트");
		
		PersonInfo info = new PersonInfo();
		info.setPerson(new Person("이씨", 30, hobbies));
		
		return info;
	}
	
}
