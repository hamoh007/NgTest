import { ComponentFixture, TestBed } from '@angular/core/testing';
import { HttpClientTestingModule } from '@angular/common/http/testing';
import { MatSelectModule } from '@angular/material/select';
import { ReactiveFormsModule } from '@angular/forms';
import { ThirdComponent } from './third.component';
import { PostsService } from './posts.service';

describe('ThirdComponent', () => {
  let component: ThirdComponent;
  let fixture: ComponentFixture<ThirdComponent>;
  let postsService: PostsService;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ThirdComponent],
      imports: [HttpClientTestingModule, MatSelectModule, ReactiveFormsModule],
    }).compileComponents();

    fixture = TestBed.createComponent(ThirdComponent);
    postsService = TestBed.inject(PostsService);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should call getAllCommentsByPostId on post selection change', () => {
    const spy = spyOn(postsService, 'getAllCommentsByPostId');
    component.selectControl.setValue(1);
    component.postSelectionChange();
    expect(spy).toHaveBeenCalledWith(1);
  });
});
